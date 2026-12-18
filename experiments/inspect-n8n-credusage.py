"""Check which active workflows reference the Meta Graph API Token credential
(id Jf9q0iNZ282BdrkO), to confirm the expired token blocks publishing too."""
import json
import sqlite3

DB = "/Users/openclaw/n8n-data/.n8n/database.sqlite"
CRED_ID = "Jf9q0iNZ282BdrkO"

con = sqlite3.connect(f"file:{DB}?mode=ro", uri=True)
con.row_factory = sqlite3.Row

for r in con.execute("SELECT id, name, nodes FROM workflow_entity"):
    nodes = r["nodes"]
    if isinstance(nodes, bytes):
        nodes = nodes.decode()
    if CRED_ID not in (nodes or ""):
        continue
    hits = []
    for n in json.loads(nodes):
        creds = n.get("credentials") or {}
        for ctype, cval in creds.items():
            if isinstance(cval, dict) and cval.get("id") == CRED_ID:
                hits.append(f"{n.get('name')} [{ctype}]")
    print(f"{r['name']} ({r['id']}):")
    for h in hits:
        print(f"    - {h}")
