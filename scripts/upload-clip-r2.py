#!/usr/bin/env python3
"""Upload a rendered clip from out/ to Cloudflare R2 and print its public URL.

Why this exists: scripts/publish-clip.sh gets the public video_url that
Instagram's Graph API needs from a Cloudflare *quick tunnel*, which has
proven unreliable - it repeatedly wedges or expires, and restarting it is
not always possible from an automated session (see the clip-lane
permission-workarounds memory). The carousel pipeline already moved off
quick tunnels onto R2 for exactly this reason (see
scripts/publish-carousel-instagram.sh and docs/CAROUSEL_PIPELINE.md). This
does the same for clip-lane videos, so publishing no longer depends on a
live tunnel process.

Unlike the carousel script this signs the request with stdlib-only AWS
SigV4 instead of boto3: the repo's python3 is an externally-managed
Homebrew install with no boto3 and no way to pip-install into it, so
depending on boto3 made this unrunnable in practice.

Usage:
  python3 scripts/upload-clip-r2.py <video-filename-in-out-dir>
Prints the public URL on success.
"""
import datetime
import hashlib
import hmac
import os
import ssl
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(REPO, "out")
KEY_PREFIX = "clip-lane"


def load_env():
    """Minimal .env loader - same vars publish-carousel-instagram.sh sources."""
    with open(os.path.join(REPO, ".env")) as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, _, val = line.partition("=")
            os.environ.setdefault(key.strip(), val.strip())


def _sign(key, msg):
    return hmac.new(key, msg.encode("utf-8"), hashlib.sha256).digest()


def signed_put(endpoint, access_key, secret_key, bucket, key, body, content_type):
    """PUT an object to an S3-compatible endpoint using SigV4 (region 'auto')."""
    host = urllib.parse.urlparse(endpoint).netloc
    now = datetime.datetime.now(datetime.timezone.utc)
    amz_date = now.strftime("%Y%m%dT%H%M%SZ")
    datestamp = now.strftime("%Y%m%d")
    region, service = "auto", "s3"

    payload_hash = hashlib.sha256(body).hexdigest()
    # Encode each path segment but keep the '/' separators intact.
    canonical_uri = "/" + "/".join(
        urllib.parse.quote(part, safe="") for part in f"{bucket}/{key}".split("/")
    )
    signed_headers = "host;x-amz-content-sha256;x-amz-date"
    canonical_headers = (
        f"host:{host}\n"
        f"x-amz-content-sha256:{payload_hash}\n"
        f"x-amz-date:{amz_date}\n"
    )
    canonical_request = "\n".join(
        ["PUT", canonical_uri, "", canonical_headers, signed_headers, payload_hash]
    )

    scope = f"{datestamp}/{region}/{service}/aws4_request"
    string_to_sign = "\n".join(
        [
            "AWS4-HMAC-SHA256",
            amz_date,
            scope,
            hashlib.sha256(canonical_request.encode("utf-8")).hexdigest(),
        ]
    )

    k_date = _sign(f"AWS4{secret_key}".encode("utf-8"), datestamp)
    k_region = _sign(k_date, region)
    k_service = _sign(k_region, service)
    k_signing = _sign(k_service, "aws4_request")
    signature = hmac.new(
        k_signing, string_to_sign.encode("utf-8"), hashlib.sha256
    ).hexdigest()

    authorization = (
        f"AWS4-HMAC-SHA256 Credential={access_key}/{scope}, "
        f"SignedHeaders={signed_headers}, Signature={signature}"
    )

    req = urllib.request.Request(
        f"{endpoint.rstrip('/')}{canonical_uri}",
        data=body,
        method="PUT",
        headers={
            "Host": host,
            "x-amz-content-sha256": payload_hash,
            "x-amz-date": amz_date,
            "Authorization": authorization,
            "Content-Type": content_type,
            "Content-Length": str(len(body)),
        },
    )
    with urllib.request.urlopen(req, timeout=180) as resp:
        return resp.status


def main():
    if len(sys.argv) != 2:
        print(__doc__, file=sys.stderr)
        return 2
    filename = sys.argv[1]
    local_path = os.path.join(OUT_DIR, filename)
    if not os.path.isfile(local_path):
        print(f"ERROR: video not found at {local_path}", file=sys.stderr)
        return 1

    load_env()
    for var in (
        "R2_ENDPOINT",
        "R2_ACCESS_KEY_ID",
        "R2_SECRET_ACCESS_KEY",
        "R2_BUCKET",
        "R2_PUBLIC_URL",
    ):
        if not os.environ.get(var):
            print(f"ERROR: {var} not set - check .env", file=sys.stderr)
            return 1

    with open(local_path, "rb") as fh:
        body = fh.read()

    key = f"{KEY_PREFIX}/{filename}"
    try:
        signed_put(
            os.environ["R2_ENDPOINT"],
            os.environ["R2_ACCESS_KEY_ID"],
            os.environ["R2_SECRET_ACCESS_KEY"],
            os.environ["R2_BUCKET"],
            key,
            body,
            "video/mp4",
        )
    except urllib.error.HTTPError as e:
        print(f"ERROR: R2 upload failed: {e.code} {e.read()[:500]!r}", file=sys.stderr)
        return 1

    url = f"{os.environ['R2_PUBLIC_URL'].rstrip('/')}/{key}"

    # Same certifi/SSL rationale as publish-carousel-instagram.sh: the macOS
    # python.org build doesn't reliably trust the system CA store.
    try:
        import certifi
        ssl_context = ssl.create_default_context(cafile=certifi.where())
    except ImportError:
        ssl_context = ssl.create_default_context()

    # Verify public reachability before trusting it, same as the carousel
    # script. r2.dev blocks the default Python urllib UA, so send a real one.
    check = urllib.request.Request(
        url, headers={"User-Agent": "Mozilla/5.0"}, method="HEAD"
    )
    for _ in range(6):
        try:
            with urllib.request.urlopen(check, timeout=10, context=ssl_context) as resp:
                if resp.status == 200:
                    print(url)
                    return 0
        except Exception:
            pass
        time.sleep(2)

    print(
        f"ERROR: uploaded {key} but it never became publicly reachable at {url}",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    sys.exit(main())
