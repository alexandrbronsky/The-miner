# THE MINER — project state
Recovered 2026-12-14 from Orchestrator conversation excerpts. Partial recovery; not a full transcript.

## Confirmed
- Former ID AS-001; name THE MINER; medium-scale slot concept.
- Wild, Unique Wild, Scatter.
- Dark Stylized Realism: tired, greedy, determined miner; dark mine, moonlit highlights; neither cartoon nor photorealistic.
- WILD v1.0: 1024×1024, 30 fps, 3.50 s, silent.
- Bonus transition screen approved with a more expressive Continue button and no unnecessary symbols.
- Fixed camera for video prompts; no zoom in/out.
- GitHub hosting first; no Vercel for now.

## Repository checkpoint
Existing main contains README.md and index.html (18,580,865 bytes). Existing index.html preserved unchanged. Its behavior and embedded assets have not been verified.

## Next step
Check browser demo and Continue interaction; identify original approved assets and recover missing specifications before changing the implementation. No real-money integration or mathematical parameters assumed.

## Checkpoint — 2026-12-15
- Stages 010–014 approved; see docs/decisions/ for detailed records.
- Stage 015 (015.1–015.5, option A) approved. See docs/decisions/015-bonus-game-interface.md.
- Owner approved publication. Decision and manifest committed; original HTML/images still pending transfer. Archive prepared in conversation. Do not claim all files are uploaded.
- Final standalone prototype has static reels, demonstration counter and multiplier UI only. No sound or production mathematics. Root index.html unchanged.
- Next: transfer exact approved files, verify hashes; then propose next stage visually for approval.

## Checkpoint — stage 016 B (2026-12-15)
- Owner selected B, Golden Treasure Result, and requested publication after functional verification. [Decision and verified asset hashes](docs/decisions/016-bonus-result.md).
- Original 015 archive recovered locally. Tested standalone stage 016 B UI passes desktop and mobile Chromium tests: 12 advances, result modal, Continue, reset, no JS errors. Original 015.5 layout retained; plaque only extracted from B design.
- Build source at prototypes/016/build_016.py. Exact 015 and 016 HTML/images still pending transfer; no claim of complete publication. Root index.html unchanged. Static demonstration only, no production math or actual base-game transition.
- Next: transfer original files into prototypes/015/ and prototypes/016/ and verify recorded hashes. Propose stage 017 only after owner review.

## Asset transfer bridge
- GitHub plugin already has Allow all actions. Local sandbox has no authenticated direct Git transport. Do not request personal tokens in chat.
- Import workflow: .github/workflows/import-approved-assets.yml; importer: tools/import_approved_assets.py; instructions: imports/README.md. Exact per-stage SHA256SUMS.txt files are committed for 015 and 016.
- Owner uploads prepared stage-numbered ZIP batches (<25 MiB each) to imports/ on main via browser; the workflow validates every file, imports complete batches only, creates IMPORT_RECEIPT.md, and removes inbox copies. Existing approved assets and root index.html must not be overwritten. For future approved stages, commit the checksum manifest first.
- Local tests passed: incomplete archive remains pending, tampered asset rejected, complete batches restore all 19 approved files byte-for-byte. GitHub-hosted run has not yet been verified; awaits owner upload of 015-01.zip, 015-02.zip, 016-01.zip. Publication remains pending until receipts and repository files are verified.

## Checkpoint — stage 017 B (2026-12-15)
- Stage 015 and 016 publication verified by import receipts: all 19 assets match approved manifests.
- Owner approved stage 017 B original hinged door reverse video and integration. See docs/decisions/017-original-vault-closing.md.
- Stage 017 manifest committed; 017-01.zip prepared and locally verified, awaiting upload to imports/. Root index.html unchanged. Hosted return to base game remains unverified. Next: verify import receipt and hosted navigation before marking complete.
