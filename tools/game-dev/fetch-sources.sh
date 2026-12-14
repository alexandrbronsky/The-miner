#!/usr/bin/env bash
set -euo pipefail
# Fetch source for inspection only; do not execute external code.
root="${GAME_DEV_SOURCE_DIR:-$HOME/.local/share/the-miner-dev-sources}"
mkdir -p "$root"
if [ ! -e "$root/reskin-stake-skills" ]; then git clone --depth 1 "https://github.com/ReSkin-Games/stake-engine-skills.git" "$root/reskin-stake-skills"; fi
 git -C "$root/reskin-stake-skills" rev-parse HEAD
if [ ! -e "$root/slot-production" ]; then git clone --depth 1 "https://github.com/ducky-duke/Accelerating-Slot-Game-Production-with-AI-Agents.git" "$root/slot-production"; fi
 git -C "$root/slot-production" rev-parse HEAD
if [ ! -e "$root/buildersgate" ]; then git clone --depth 1 "https://github.com/Thepizzapie/BuildersGate.git" "$root/buildersgate"; fi
 git -C "$root/buildersgate" rev-parse HEAD
if [ ! -e "$root/casino-developer-skills" ]; then git clone --depth 1 "https://github.com/egorfedorov/Slot-Casino-Game-Developer-Skills-for-Stake-Engine.git" "$root/casino-developer-skills"; fi
 git -C "$root/casino-developer-skills" rev-parse HEAD
if [ ! -e "$root/berry-skills" ]; then git clone --depth 1 "https://github.com/tiagoadjim/stake-engine-skills.git" "$root/berry-skills"; fi
 git -C "$root/berry-skills" rev-parse HEAD
if [ ! -e "$root/gamedev-skills" ]; then git clone --depth 1 "https://github.com/gamedev-skills/awesome-gamedev-agent-skills.git" "$root/gamedev-skills"; fi
 git -C "$root/gamedev-skills" rev-parse HEAD
if [ ! -e "$root/playwright-mcp" ]; then git clone --depth 1 "https://github.com/microsoft/playwright-mcp.git" "$root/playwright-mcp"; fi
 git -C "$root/playwright-mcp" rev-parse HEAD
if [ ! -e "$root/stake-web-sdk" ]; then git clone --depth 1 "https://github.com/engineio/web-sdk.git" "$root/stake-web-sdk"; fi
 git -C "$root/stake-web-sdk" rev-parse HEAD
if [ ! -e "$root/stake-math-sdk" ]; then git clone --depth 1 "https://github.com/engineio/math-sdk.git" "$root/stake-math-sdk"; fi
 git -C "$root/stake-math-sdk" rev-parse HEAD
