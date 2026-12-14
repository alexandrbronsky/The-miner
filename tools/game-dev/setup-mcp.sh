#!/usr/bin/env bash
# Install the tested stdio servers in this checkout's ignored runtime directory.
set -euo pipefail
cd "$(dirname "$0")/runtime"
command -v node >/dev/null
command -v uv >/dev/null
test -x /usr/bin/chromium
npm install --prefix playwright --ignore-scripts --no-audit --no-fund @playwright/mcp@0.0.87
docs_rev=fefadc7bd117f8e06f0a01e750408da2244f8d8f
if [[ ! -d docs/.git ]]; then
  git init docs
  git -C docs remote add origin https://github.com/StakeEngine/docs.git
fi
git -C docs fetch --depth 1 origin "$docs_rev"
git -C docs checkout --detach "$docs_rev"
(
  cd docs/mcp-server
  npx --yes pnpm@10.5.0 install --frozen-lockfile --ignore-scripts
  npx --yes pnpm@10.5.0 build
)
if [[ ! -x buildersgate/bin/python ]]; then
  uv venv --python 3.12 buildersgate
fi
uv pip install --python buildersgate/bin/python 'git+https://github.com/Thepizzapie/BuildersGate.git@6e6bfa2fd2e0e53890e1fa675e213affb4294919'
