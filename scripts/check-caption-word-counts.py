#!/usr/bin/env python3
"""
Caption word-count gate — part of the Verify stage
(docs/PRODUCTION_WORKFLOW.md).

KineticCaption (src/components/kinetic-captions.tsx) matches `lines` to
`wordTimings` POSITIONALLY: total words across all `lines` strings must
exactly equal `wordTimings.length`, or the component silently falls back
to proportional (non-real) timing for the WHOLE caption, not just the
mismatched word. This has shipped real bugs twice: a stray ASR-merged
token ("of the" as one array entry, split into 2 words on display) in a
clip-lane words.json, and a copy-pasted Read-tool line-number gutter
("1\\t...") accidentally spoken as a word by Cartesia. Both were caught by
eye, after the fact - this script catches them automatically, every time,
before a render is trusted.

Scans every .tsx file under src/ for `lines={EXPR}` + `wordTimings={EXPR2}`
pairs on the same JSX tag, resolves each EXPR against:
  - a module-level `const NAME = [...]` string-array literal
  - a module-level `const NAME = { key: [...], ... }` object-of-arrays
    (accessed as `NAME.key`)
  - a `.json` import (either the whole file is the array, or an object
    with a top-level array field)
and compares total word count (each `lines` string split on whitespace)
against the wordTimings array length.

Anything it can't confidently resolve is reported as SKIPPED, not silently
passed — an unresolved case is a gap in this gate, not a clean bill of
health. Exits non-zero if any real MISMATCH is found (SKIPPED alone does
not fail the gate).

Usage: python3 scripts/check-caption-word-counts.py [src-dir]
"""
import json
import os
import re
import sys

SRC_DIR = sys.argv[1] if len(sys.argv) > 1 else "src"
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TAG_RE = re.compile(
    r"<\w+[^>]*?\blines=\{([^}]+)\}[^>]*?\bwordTimings=\{([^}]+)\}[^>]*?/?>",
    re.S,
)
# also catch the reverse attribute order
TAG_RE_REV = re.compile(
    r"<\w+[^>]*?\bwordTimings=\{([^}]+)\}[^>]*?\blines=\{([^}]+)\}[^>]*?/?>",
    re.S,
)

IMPORT_JSON_RE = re.compile(r'import\s+(\w+)\s+from\s+["\']([^"\']+\.json)["\']')

# A single complete quoted JS string token, either quote style — matched
# as one alternation so a double-quote character embedded inside a
# single-quoted string (or vice versa) can never be mistaken for a
# separate string boundary. Must always be used together (build the
# "is this an array of strings" detector from the SAME token, not a
# quote-specific one) or exactly this class of cross-quote leakage bug
# reappears — this cost a false-positive MISMATCH on fable5-ban-blueprint's
# `'...it\'s handling a "high-security task."'` during that guard's own
# first run (2026-07-17): a double-quoted substring nested inside a
# single-quoted string got extracted as its own bogus "string."
STRING_ELEM_RE = re.compile(r"'(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\"")

# `const NAME = {` / `const NAME = [` start — the true end is found by
# depth-counted bracket matching (find_matching_close below), NOT by
# regex, because regex cannot reliably match nested braces/brackets
# (`const D = {...} as const;` followed later by `const L = {...};` was
# swallowed into one bogus match by an earlier `(.*?)\n\};`-style regex
# during this guard's own first run, 2026-07-17 — the non-greedy dot
# doesn't know about nesting, it just finds the next literal `};`
# wherever that happens to be, including past several unrelated
# declarations and the actual construct it should have stopped at).
CONST_START_RE = re.compile(r"const\s+(\w+)\s*=\s*([\[{])")
OBJECT_KEY_START_RE = re.compile(r"(\w+)\s*:\s*\[")


def find_matching_close(src, open_idx):
    """Given the index of an opening `{`/`[`, return the index of its
    matching close, skipping over string/template literals and comments
    so brackets inside them are never counted."""
    open_char = src[open_idx]
    close_char = "}" if open_char == "{" else "]"
    depth = 0
    i = open_idx
    n = len(src)
    while i < n:
        c = src[i]
        if c in ("'", '"', "`"):
            quote = c
            i += 1
            while i < n and src[i] != quote:
                i += 2 if src[i] == "\\" else 1
            i += 1
            continue
        if c == "/" and i + 1 < n and src[i + 1] == "/":
            while i < n and src[i] != "\n":
                i += 1
            continue
        if c == "/" and i + 1 < n and src[i + 1] == "*":
            i += 2
            while i + 1 < n and not (src[i] == "*" and src[i + 1] == "/"):
                i += 1
            i += 2
            continue
        if c == open_char:
            depth += 1
        elif c == close_char:
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return -1


def extract_strings(body):
    """Full quoted-string tokens (either quote style) with outer quotes stripped."""
    return [tok[1:-1] for tok in STRING_ELEM_RE.findall(body)]


def word_count(strings):
    total = 0
    for s in strings:
        s = s.replace("\\n", " ").replace('\\"', '"')
        total += len(s.split())
    return total


def find_json_imports(src):
    return dict(IMPORT_JSON_RE.findall(src))


def find_const_arrays(src):
    """identifier -> list of raw string literals (top-level `const X = [...]`)."""
    out = {}
    for m in CONST_START_RE.finditer(src):
        name, bracket = m.group(1), m.group(2)
        if bracket != "[":
            continue
        open_idx = m.end() - 1
        close_idx = find_matching_close(src, open_idx)
        if close_idx == -1:
            continue
        out[name] = extract_strings(src[open_idx + 1:close_idx])
    return out


def find_const_objects(src):
    """identifier -> {key: [list of raw string literals]} for `const X = {k: [...], ...}`."""
    out = {}
    for m in CONST_START_RE.finditer(src):
        name, bracket = m.group(1), m.group(2)
        if bracket != "{":
            continue
        open_idx = m.end() - 1
        close_idx = find_matching_close(src, open_idx)
        if close_idx == -1:
            continue
        body = src[open_idx + 1:close_idx]
        keys = {}
        for km in OBJECT_KEY_START_RE.finditer(body):
            key = km.group(1)
            key_open = km.end() - 1
            key_close = find_matching_close(body, key_open)
            if key_close == -1:
                continue
            keys[key] = extract_strings(body[key_open + 1:key_close])
        if keys:
            out[name] = keys
    return out


def resolve_lines_expr(expr, const_arrays, const_objects):
    expr = expr.strip()
    if expr.startswith("["):
        # inline array literal directly in the JSX attribute
        literals = extract_strings(expr)
        if literals:
            return word_count(literals), None
        return None, f"inline array literal had no parseable strings: `{expr[:80]}...`"
    if expr in const_arrays:
        return word_count(const_arrays[expr]), None
    if "." in expr:
        base, _, key = expr.partition(".")
        if base in const_objects and key in const_objects[base]:
            return word_count(const_objects[base][key]), None
    return None, f"could not resolve lines expr `{expr}`"


def resolve_wordtimings_expr(expr, json_imports, file_dir):
    expr = expr.strip()
    if expr not in json_imports:
        return None, f"could not resolve wordTimings expr `{expr}` (not a known json import)"
    rel_path = json_imports[expr]
    abs_path = os.path.normpath(os.path.join(file_dir, rel_path))
    if not os.path.isfile(abs_path):
        return None, f"json import `{rel_path}` not found on disk (resolved {abs_path})"
    try:
        data = json.load(open(abs_path))
    except Exception as e:
        return None, f"failed to parse json `{rel_path}`: {e}"
    if isinstance(data, list):
        return len(data), None
    return None, f"json `{rel_path}` is not a top-level array (unexpected shape for wordTimings)"


def check_file(path):
    src = open(path, encoding="utf-8").read()
    json_imports = find_json_imports(src)
    const_arrays = find_const_arrays(src)
    const_objects = find_const_objects(src)
    file_dir = os.path.dirname(path)

    results = []
    matches = [(m.group(1), m.group(2)) for m in TAG_RE.finditer(src)]
    matches += [(m.group(2), m.group(1)) for m in TAG_RE_REV.finditer(src)]

    for lines_expr, wt_expr in matches:
        word_total, lines_err = resolve_lines_expr(lines_expr, const_arrays, const_objects)
        wt_total, wt_err = resolve_wordtimings_expr(wt_expr, json_imports, file_dir)
        if lines_err or wt_err:
            results.append(("SKIPPED", lines_expr, wt_expr, lines_err or wt_err))
        elif word_total != wt_total:
            results.append(("MISMATCH", lines_expr, wt_expr, f"lines={word_total} words, wordTimings={wt_total} entries"))
        else:
            results.append(("OK", lines_expr, wt_expr, f"{word_total} words"))
    return results


def main():
    root = os.path.join(REPO_ROOT, SRC_DIR)
    any_mismatch = False
    any_skipped = False
    checked_files = 0
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            if not fn.endswith(".tsx"):
                continue
            path = os.path.join(dirpath, fn)
            results = check_file(path)
            if not results:
                continue
            checked_files += 1
            rel = os.path.relpath(path, REPO_ROOT)
            for status, lines_expr, wt_expr, detail in results:
                if status == "MISMATCH":
                    any_mismatch = True
                    print(f"MISMATCH  {rel}  lines={{{lines_expr}}} wordTimings={{{wt_expr}}}  -  {detail}")
                elif status == "SKIPPED":
                    any_skipped = True
                    print(f"SKIPPED   {rel}  lines={{{lines_expr}}} wordTimings={{{wt_expr}}}  -  {detail}")

    print(f"\nChecked {checked_files} file(s) with caption usage.")
    if any_mismatch:
        print("FAIL — one or more caption word-count mismatches found. Fix before rendering/publishing.")
        sys.exit(1)
    if any_skipped:
        print("PASS (with SKIPPED cases — not verified, review manually).")
    else:
        print("PASS — all resolvable caption usages have matching word counts.")


if __name__ == "__main__":
    main()
