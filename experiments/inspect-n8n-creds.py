"""List n8n credential names/types (NOT secrets) so the loop can report exactly
which credential a human needs to refresh. Does not decrypt anything."""
import sqlite3

DB = "/Users/openclaw/n8n-data/.n8n/database.sqlite"
con = sqlite3.connect(f"file:{DB}?mode=ro", uri=True)
con.row_factory = sqlite3.Row

print("=== credentials ===")
for r in con.execute("SELECT id, name, type, updatedAt FROM credentials_entity ORDER BY updatedAt DESC"):
    print(dict(r))

print("\n=== workflows (active) ===")
for r in con.execute("SELECT id, name, active FROM workflow_entity ORDER BY updatedAt DESC LIMIT 15"):
    print(dict(r))
