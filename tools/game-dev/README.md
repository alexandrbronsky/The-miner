# THE MINER — developer toolkit
This branch prepares a reference catalog and an original project skill, not installed ChatGPT plugins.
Nine upstream repositories were reachable during initial review; XGENIA was not accessible and is listed separately. Licenses, dependency security and individual skill compatibility have not yet been fully reviewed.
Run bash tools/game-dev/fetch-sources.sh in a separate development environment to fetch the nine sources for review. The script does not install dependencies or execute downloaded code. It stores files outside the public repository by default.
Playwright MCP needs a supported MCP client and runtime. SDKs and standalone agent applications need their own setup. Do not merge into the game or run third-party installers without review. The project-specific skill is locally authored, not a copy of upstream skills.
