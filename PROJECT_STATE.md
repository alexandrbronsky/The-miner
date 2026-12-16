# THE MINER — current checkpoint
Updated 2026-12-16. Start every new chat here.

## Visual quality checkpoint
01 approved with the original title. See assets/visual-01 and APPROVED.md. The main screen is a static reference. 02 approved. The independent 5×4 frame is in assets/visual-02. 03 approved. Static S01–S08 textures are in assets/visual-03. 04 approved. Special symbol clips and the placement viewer are in assets/visual-04. 05 approved. The control panel preview is in assets/visual-05. 06 approved. Reel motion and the corrected clip handoff are in assets/visual-06. Stages 07–07.3 approved together in assets/visual-07. Game integration 018.1 remains open.

Base game rule 07.1 confirmed in DECISIONS.md. Count Unique Wild participation once per winning cascade. 07.3 keeps consecutive participation and shows a fading multiplier centered over the reels. Next review integration with the existing bonus transition. The scripted examples do not define payout math.

## Current stage: 018.1 — unified visual demonstration
Status: open, not approved. Owner authorized project management documentation, not new game changes. Use exact approved assets in GitHub; do not depend on old chat attachments. A prior 018.1 demo and preview were listed in ChatGPT Library but byte access failed; neither is present in the baseline repository. Rebuild only from verified originals if necessary, with no redesign.

## Verified baseline
- Repository: alexandrbronsky/The-miner, main; baseline commit 7b541eb6484f5b1f8f060edca8cda3dbb43a423c.
- Root index.html (18,580,865 bytes) is the existing base demo; preserved; runtime not verified in this task.
- 015 A: all 15 assets imported, including final 015.5 demo.
- 016 B: all 4 approved assets imported; local desktop/mobile UI tests documented in decision. Static reels, fixed demo win, no production math.
- 017 B: all 5 approved assets imported; original hinged closing reverse MP4 and standalone demo. Hosted return to base game not verified.
- Each stage has IMPORT_RECEIPT.md confirming SHA-256 manifest match. This audit checked repository inventory and receipts, not an independent binary rehash.
- Stage 010–014 approvals recorded in docs/decisions; 001–009 partial recovery in DECISIONS.md.

## Next action
Inspect root demo and exact 015–017 demos in a checked-out repository. Build a separate 018.1 visual integration candidate, showing base game, original bonus transition, 015 bonus, 016 result and 017 closing/return. Identify missing source or transition interfaces; do not invent them. Test desktop and mobile Safari/Chromium where available; show actual preview to owner before publishing game changes. Keep root index.html and originals unchanged until explicit approval.

## Constraints
Read AGENTS.md and DESIGN_LOCK.md. GitHub first; no Vercel. No live-money integration or production math assumed. No credentials in public repo. Existing import bridge remains available: imports/README.md and .github/workflows/import-approved-assets.yml.

## Navigation
MASTER_PLAN.md — roadmap; APPROVED.md — approvals; DECISIONS.md — historical decisions; ASSETS.json — baseline file inventory; CHANGELOG.md — management milestones. Historical checkpoint available in baseline commit.

## Verified asset update
See assets/symbols/README.md and assets/SHA256SUMS.txt. The new files restore the 012 PNG pair and 014 mechanism artwork and add current symbol media. All four videos decoded to 105 frames each. The 013 original is still unverified. Stage 018.1 has local review builds only. Next locate the original base scene and confirm integration separately. Root index.html and stages 015–017 are unchanged.
