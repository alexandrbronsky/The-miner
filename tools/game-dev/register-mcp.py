"""Register the project's stdio servers with Codex CLI using absolute paths."""
import subprocess
import tomllib
from pathlib import Path

root = Path(__file__).resolve().parents[2]
with (root / ".codex/config.toml").open("rb") as stream:
    servers = tomllib.load(stream)["mcp_servers"]

for name, server in servers.items():
    command = [server["command"], *server["args"]]
    command = [str(root / part) if part.startswith("tools/") else part for part in command]
    subprocess.run(["codex", "mcp", "add", name, "--", *command], check=True)
