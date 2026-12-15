#!/usr/bin/env python3
"""Import only byte-exact assets explicitly approved in stage SHA256SUMS.txt.
Run from the repository root. Never executes code from an archive."""
import hashlib
import re
import zipfile
from pathlib import Path

ROOT = Path(".")
INBOX = ROOT / "imports"
MAX_SIZE = 90 * 1024 * 1024
MAX_BATCH = 512 * 1024 * 1024
groups = {}
for p in sorted(INBOX.glob("*.zip")):
    m = re.fullmatch(r"(\d{3})-\d{2}\.zip", p.name)
    if not m:
        raise ValueError(f"Unexpected archive name: {p.name}")
    groups.setdefault(m[1], []).append(p)

def digest(data):
    return hashlib.sha256(data).hexdigest()

for stage, archives in groups.items():
    dest = ROOT / "prototypes" / stage
    expected = {}
    for line in (dest / "SHA256SUMS.txt").read_text().splitlines():
        if not line.strip():
            continue
        sha, name = line.split(maxsplit=1)
        if not re.fullmatch(r"[a-f0-9]{64}", sha) or not re.fullmatch(r"[A-Za-z0-9_.() -]+", name) or name in (".", "..") or name in expected:
            raise ValueError(f"Invalid manifest entry: {line}")
        expected[name] = sha
    if not expected:
        raise ValueError(f"Empty manifest for {stage}")
    received = {}
    total = 0
    for archive in archives:
        with zipfile.ZipFile(archive) as z:
            for info in z.infolist():
                name = info.filename
                if name not in expected or name in received or info.is_dir():
                    raise ValueError(f"Unexpected or duplicate entry: {name}")
                if info.file_size > MAX_SIZE:
                    raise ValueError(f"File too large: {name}")
                total += info.file_size
                if total > MAX_BATCH:
                    raise ValueError("Batch too large")
                data = z.read(info)
                if digest(data) != expected[name]:
                    raise ValueError(f"Checksum mismatch: {name}")
                received[name] = data
    missing = []
    for name, sha in expected.items():
        p = dest / name
        if p.is_symlink():
            raise ValueError(f"Symlink not permitted: {p}")
        if p.exists() and digest(p.read_bytes()) != sha:
            raise ValueError(f"Existing file differs from approved hash: {p}")
        if not p.exists() and name not in received:
            missing.append(name)
    if missing:
        print(f"Stage {stage}: awaiting {len(missing)} files; no changes made.")
        continue
    for name, data in received.items():
        p = dest / name
        if not p.exists():
            p.write_bytes(data)
    for name, sha in expected.items():
        if digest((dest / name).read_bytes()) != sha:
            raise ValueError(f"Post-write verification failed: {name}")
    receipt = dest / "IMPORT_RECEIPT.md"
    receipt.write_text(f"# Stage {stage}: asset import verified\n\nAll {len(expected)} approved assets match SHA-256 manifest.\n")
    for archive in archives:
        archive.unlink()
    print(f"Stage {stage}: verified {len(expected)} assets.")
