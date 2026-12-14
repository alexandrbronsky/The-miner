#!/usr/bin/env bash
set -euo pipefail
# Install outside the public Git repository. No API keys are read or written.
ROOT="${AI_AGENT_HOME:-$HOME/.local/share/ai-agent-stack}"
mkdir -p "$ROOT"
python3 -m venv "$ROOT/venv"
"$ROOT/venv/bin/python" -m pip install --upgrade pip
"$ROOT/venv/bin/python" -m pip install mem0ai langgraph langchain-openai langgraph-checkpoint-sqlite
npm install --prefix "$ROOT/openclaw" --allow-scripts=openclaw openclaw@latest
"$ROOT/openclaw/node_modules/.bin/openclaw" --version
"$ROOT/venv/bin/python" -c 'from mem0 import Memory; from langgraph.graph import StateGraph; print("Mem0 and LangGraph imports: OK")'
"$ROOT/venv/bin/python" -m pip freeze > "$ROOT/requirements-installed.txt"
printf '\nInstalled in %s\nTo configure OpenClaw: %s/openclaw/node_modules/.bin/openclaw onboard\n' "$ROOT" "$ROOT"
