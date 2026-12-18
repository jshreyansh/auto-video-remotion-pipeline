#!/usr/bin/env python3
"""
Fetch N candidate stock photos per query from Pexels so they can be
visually previewed before picking one — per ASSET_SOURCING.md, search
relevance/filenames are never evidence of appropriate content, only
looking at the actual image is.

Usage: python3 fetch-candidates.py <query> <out_dir> [count]
"""
import sys, os, json, ssl, urllib.request, urllib.parse

def _ssl_context():
    try:
        import certifi
        return ssl.create_default_context(cafile=certifi.where())
    except ImportError:
        ctx = ssl.create_default_context()
        ctx.check_hostname = False
        ctx.verify_mode = ssl.CERT_NONE
        return ctx

SSL_CTX = _ssl_context()

def load_env():
    for path in [os.path.expanduser("~/auto-video-remotion-pipeline/.env"), os.path.expanduser("~/.openclaw/.env")]:
        if os.path.exists(path):
            with open(path) as f:
                for line in f:
                    line = line.strip()
                    if line and not line.startswith('#') and '=' in line:
                        k, v = line.split('=', 1)
                        if k not in os.environ:
                            os.environ[k] = v

def main():
    query = sys.argv[1]
    out_dir = sys.argv[2]
    count = int(sys.argv[3]) if len(sys.argv) > 3 else 5
    os.makedirs(out_dir, exist_ok=True)
    load_env()
    api_key = os.environ.get("PEXELS_API_KEY")
    if not api_key:
        print("No PEXELS_API_KEY found", file=sys.stderr)
        sys.exit(1)

    q = urllib.parse.quote(query)
    url = f"https://api.pexels.com/v1/search?query={q}&per_page={count}&orientation=square&size=large"
    req = urllib.request.Request(url, headers={"Authorization": api_key, "User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, context=SSL_CTX, timeout=15) as resp:
        data = json.loads(resp.read())
    photos = data.get("photos", [])
    if not photos:
        print("No results", file=sys.stderr)
        sys.exit(1)

    slug = "".join(c if c.isalnum() else "-" for c in query.lower()).strip("-")
    for i, p in enumerate(photos):
        img_url = p["src"]["large"]
        dest = os.path.join(out_dir, f"{slug}-{i}.jpg")
        req2 = urllib.request.Request(img_url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req2, context=SSL_CTX, timeout=20) as r2:
            with open(dest, "wb") as f:
                f.write(r2.read())
        print(f"{dest}  (photographer: {p.get('photographer')}, pexels.com/photo/{p.get('id')})")

if __name__ == "__main__":
    main()
