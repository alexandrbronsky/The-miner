# Recovered design decisions
| ID | Decision | Option |
|---|---|---|
| 001 | Living Mine | B |
| 002 | Natural Elements | B |
| 003 | Determined Miner | B |
| 004 | Golden Discovery | B |
| 005 | Ancient Vault | C |
| 006 | Mechanical Mine Lite | Not recovered |
| 007 | Ore Glow / individual destruction | Not recovered |
| 008 | Underground Vault | C |
| 009 | Adaptive Performance | B |

These names are recovered from prior conversation summaries; full technical details remain unverified. Bonus transition: approved composition, expressive Continue button, no extra symbols. Do not invent missing specifications.

## Subsequent approvals
- 010–014: see individual records in docs/decisions/.
- 015 — Bonus Game Interface, A, all substages approved 2026-12-15. [Final decision](docs/decisions/015-bonus-game-interface.md). Asset publication pending; manifest recorded.
- 016 — Golden Treasure Result, B, selected and UI verified 2026-12-15. [Decision](docs/decisions/016-bonus-result.md). Build source committed; original binary and generated HTML transfer pending.
- 017 — Original Vault Closing, B, video and UI integration approved. [Decision](docs/decisions/017-original-vault-closing.md). Asset upload pending; hosted return unverified.

## Publication status correction — 2026-12-15
The pending-transfer labels above are historical. Import receipts and repository inventory now confirm 015 (15), 016 (4), 017 (5) approved assets present. Hosted navigation remains unverified. 018.1 is open; no new visual approval. See PROJECT_STATE.md and APPROVED.md.

## Symbols — publication selection
Use assets/symbols/scatter-v3.mp4 with one continuous opening and separate highlights. Only assets/symbols/unique-wild.mp4 (second take, long source) was selected for Unique Wild. Standardized special clips run for 3.5 seconds. Stage 012 PNGs and the two stage 014 mechanism PNGs match their decision hashes.

## Visual quality 01
Keep the original title and two distinct compositions. Use matching base and logo PNGs with layout.json coordinates. The reconstructed background behind each title and scaled derivatives are documented in assets/visual-01. Visual quality 02 covers the fixed 5×4 frame and requires separate review.

## Visual quality 02
Use the fixed frame and matching mask at the same origin. Symbols render under the frame. Spin overlaps its lower edge. Keep existing main-screen geometry and original symbol sources for stage 03.

## Visual quality 03
Use the 900×564 inner textures from assets/visual-03 beneath the matching visual-02 window mask. Preserve the 1024×1024 masters. Approval covers static regular symbols only.

## Visual quality 04
Use the 768×480 silent derivatives in assets/visual-04 under the frame 02 mask. Preserve the 1024×1024 masters. The demo key position is for visual review only.

## Visual quality 05
Preserve the panel layout and states for Info, amount controls, Spin or Stop, Turbo and Auto. Demo settings use double-speed playback and repeat counts of 3, 5 or 10. These are interface settings only.

## Visual quality 06
Keep the five staggered stops over 1.8 s and the 3.5 s normal-speed clips. Cache the first decoded frames, rewind during travel and blend from the frozen landing. Layouts are scripted for review only.

## 07 — Combination highlights
Use the gold rim and play clips only in participating cells. Refill after destruction and evaluate the next cascade within the same spin. The three-chest example is for visual review.

## 07.1 — Base game multiplier trigger
Owner confirmed one progression step per cascade if any winning combination includes Unique Wild. Evaluate all wins from the same board together. Multiple winning lines sharing Unique Wild count once. Mere presence, regular Wild and ordinary wins do not advance the multiplier. Reevaluate after each refill. Golden Rush retains the Vault Key trigger from decision 012. The base game ladder and payout timing remain provisional. Consecutive participation is defined below.

## 07.2 — Consecutive Unique Wild participation
Keep the winning Unique Wild in its cell while it participates in consecutive winning cascades. Disable the boost on the missed cascade and replace the previously active miner on refill. The on-symbol badge was superseded by 07.3. The numeric ladder remains provisional.

## 07.3 — Multiplier display revision
Keep the cascade mechanics. Replace the persistent symbol badge with a brief golden multiplier centered over the reels that fades out. Approved timing is 1.2 s or 0.8 s in Turbo. The owner approved the consolidated 07–07.3 build for main.
