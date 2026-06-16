#!/usr/bin/env node

/**
 * CLI Discovery System - Enhanced
 * Core to OpenClaw's CLI-first philosophy
 * Enables tool chaining without framework dependencies
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class CLIDiscovery {
  constructor() {
    this.tools = new Map();
    this.scanPaths = this.getSystemPaths();
  }

  /**
   * Get system PATH directories
   */
  getSystemPaths() {
    const pathEnv = process.env.PATH || '';
    return pathEnv.split(path.delimiter)
      .filter(dir => fs.existsSync(dir) && fs.lstatSync(dir).isDirectory());
  }

  /**
   * Scan directories for executable files
   */
  async scanForExecutables() {
    console.log('Scanning system for CLI tools...');
    
    for (const dir of this.scanPaths) {
      try {
        const files = await fs.promises.readdir(dir, { withFileTypes: true });
        
        for (const file of files) {
          if (file.isFile() && this.isExecutable(file)) {
            const toolPath = path.join(dir, file.name);
            await this.discoverToolMetadata(toolPath);
          }
        }
      } catch (error) {
        // Skip directories we can't read
      }
    }

    console.log(`Discovered ${this.tools.size} CLI tools`);
    return this.tools;
  }

  /**
   * Check if file is executable
   */
  isExecutable(file) {
    // On Unix-like systems, check execute permissions
    if (process.platform !== 'win32') {
      const mode = file.mode;
      return (mode & 0o111) !== 0; // Any execute bit set
    }
    
    // On Windows, check common executable extensions
    const execExtensions = ['.exe', '.bat', '.cmd', '.ps1'];
    return execExtensions.some(ext => file.name.endsWith(ext));
  }

  /**
   * Discover tool metadata using help/--help
   */
  async discoverToolMetadata(toolPath) {
    const toolName = path.basename(toolPath);
    
    try {
      // Try multiple help command formats
      const helpCommands = [
        `${toolPath} --help`,
        `${toolPath} -h`,
        `${toolPath} help`,
        `${toolPath} --version`
      ];

      for (const cmd of helpCommands) {
        try {
          const output = execSync(cmd, { 
            encoding: 'utf8', 
            timeout: 2000,
            stdio: ['ignore', 'pipe', 'ignore'] 
          });
          
          this.tools.set(toolName, {
            path: toolPath,
            name: toolName,
            version: this.extractVersion(output),
            help: output.trim(),
            examples: this.generateExamples(toolName, output)
          });
          
          return; // Stop after first successful command
        } catch (error) {
          // Try next help command
        }
      }
    } catch (error) {
      // If all help commands fail, just register basic info
      this.tools.set(toolName, {
        path: toolPath,
        name: toolName,
        version: null,
        help: null,
        examples: []
      });
    }
  }

  /**
   * Extract version from help output
   */
  extractVersion(output) {
    const versionRegex = /(\d+\.\d+\.\d+)|v?\d+\.\d+(\.\d+)?/g;
    const match = output.match(versionRegex);
    return match ? match[0] : null;
  }

  /**
   * Generate example commands from help text
   */
  generateExamples(toolName, helpText) {
    const examples = [];
    
    // Simple usage example
    examples.push(`${toolName} --help`);
    
    // Look for common patterns in help text
    if (helpText && helpText.includes('input')) {
      examples.push(`${toolName} input.txt output.txt`);
    }
    
    if (helpText && helpText.includes('convert')) {
      examples.push(`${toolName} -i input.mp4 output.avi`);
    }
    
    return examples.slice(0, 3); // Limit to 3 examples
  }

  /**
   * Get tool by name
   */
  getTool(name) {
    return this.tools.get(name);
  }

  /**
   * List all discovered tools
   */
  listTools() {
    return Array.from(this.tools.values());
  }

  /**
   * Execute a tool with arguments
   */
  async execute(toolName, args = [], options = {}) {
    const tool = this.getTool(toolName);
    if (!tool) {
      // Fall back to direct execution if tool not in registry
      const cmd = `${toolName} ${args.join(' ')}`;
      try {
        console.log(`Executing directly: ${cmd}`);
        const output = execSync(cmd, { 
          encoding: 'utf8', 
          timeout: options.timeout || 30000,
          stdio: options.silent ? ['ignore', 'pipe', 'ignore'] : 'pipe'
        });
        
        return {
          success: true,
          output: output.trim(),
          tool: toolName,
          command: cmd
        };
      } catch (error) {
        return {
          success: false,
          error: error.message,
          tool: toolName,
          command: cmd
        };
      }
    }

    const cmd = `${tool.path} ${args.join(' ')}`;
    
    try {
      console.log(`Executing: ${cmd}`);
      const output = execSync(cmd, { 
        encoding: 'utf8', 
        timeout: options.timeout || 30000,
        stdio: options.silent ? ['ignore', 'pipe', 'ignore'] : 'pipe'
      });
      
      return {
        success: true,
        output: output.trim(),
        tool: toolName,
        command: cmd
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        tool: toolName,
        command: cmd
      };
    }
  }

  /**
   * Create tool chain from workflow description
   */
  createToolChain(workflow) {
    return workflow.split('|').map(step => step.trim());
  }

  /**
   * Execute tool chain
   */
  async executeChain(chain, input = null) {
    let currentInput = input;
    
    for (const step of chain) {
      const [toolName, ...args] = step.split(' ').map(s => s.trim());
      
      if (currentInput) {
        args.unshift(currentInput);
      }
      
      const result = await this.execute(toolName, args);
      
      if (!result.success) {
        throw new Error(`Chain failed at ${toolName}: ${result.error}`);
      }
      
      currentInput = result.output;
    }
    
    return currentInput;
  }

  /**
   * Register a tool manually
   */
  registerTool(name, path, version = null, help = null, examples = []) {
    this.tools.set(name, {
      path,
      name,
      version,
      help,
      examples
    });
  }

  /**
   * Test if a tool is available
   */
  async testToolAvailability(name) {
    try {
      const result = await this.execute(name, ['--version']);
      return result.success;
    } catch (error) {
      return false;
    }
  }
}

// Export for use in other modules
module.exports = CLIDiscovery;

// If run directly, perform a test scan
if (require.main === module) {
  const cliDiscovery = new CLIDiscovery();
  
  cliDiscovery.scanForExecutables()
    .then(() => {
      console.log('\n=== Discovered Tools ===');
      cliDiscovery.listTools().forEach(tool => {
        console.log(`\n${tool.name}:`);
        console.log(`  Path: ${tool.path}`);
        console.log(`  Version: ${tool.version || 'Unknown'}`);
        if (tool.examples.length > 0) {
          console.log('  Examples:');
          tool.examples.forEach(ex => console.log(`    ${ex}`));
        }
      });

      // Test executing a tool
      cliDiscovery.execute('ffmpeg', ['-version'])
        .then(result => {
          if (result.success) {
            console.log('\nffmpeg test successful');
          } else {
            console.log('\nffmpeg test failed');
          }
        });
    })
    .catch(error => {
      console.error('Error during scan:', error);
    });
}