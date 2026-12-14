#!/usr/bin/env bash
set -euo pipefail
# Install outside the public Git repository. No API keys are read or written.
ROOT="${AI_AGENT_HOME:-$HOME/.local/share/ai-agent-stack}"
mkdir -p "$ROOT"
python3 -m venv "$ROOT/venv"
"$ROOT/venv/bin/python" -m pip install --upgrade pip
"$ROOT/venv/bin/python" -m pip install mem0ai langgraph langchain-openai langgraph-checkpoint-sqlite
mkdir -p "$ROOT/openclaw"
if [ ! -f "$ROOT/openclaw/package.json" ]; then
  printf '%s\n' '{"private":true,"allowScripts":{"openclaw":true}}' > "$ROOT/openclaw/package.json"
else
  (cd "$ROOT/openclaw" && npm pkg set allowScripts.openclaw=true --json)
fi
(cd "$ROOT/openclaw" && npm install openclaw@latest)
"$ROOT/openclaw/node_modules/.bin/openclaw" --version
"$ROOT/venv/bin/python" -c 'from mem0 import Memory; from langgraph.graph import StateGraph; print("Mem0 and LangGraph imports: OK")'
"$ROOT/venv/bin/python" -m pip freeze > "$ROOT/requirements-installed.txt"
printf '\nInstalled in %s\nTo configure OpenClaw: %s/openclaw/node_modules/.bin/openclaw onboard\n' "$ROOT" "$ROOT"
