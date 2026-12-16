# Approval register
| Stage | Owner decision | Repository evidence | Validation |
|---|---|---|---|
| 001–009 | Partial recovered decisions | DECISIONS.md | Missing details not invented |
| 010–014 | Approved | docs/decisions/ | Individual records |
| 015 A | All substages approved; publication authorized | prototypes/015/IMPORT_RECEIPT.md | 15 assets match manifest per receipt |
| 016 B | Golden Treasure Result; publish if functional | prototypes/016/IMPORT_RECEIPT.md | 4 assets match manifest; prior local UI tests recorded |
| 017 B | Original video and integration approved | prototypes/017/IMPORT_RECEIPT.md | 5 assets match manifest; hosted navigation unverified |
| 018.1 | Started; visual approval pending | PROJECT_STATE.md | Not assembled or tested in this task |

Management documents authorized 2026-12-15. No approval of a new game build implied. Historical decisions in DECISIONS.md and docs/decisions/ remain intact.

## Symbol review
The owner approved Scatter v3 and selected only Unique Wild take 2 from the long source. See [asset paths and validation](assets/symbols/README.md). Stage 018.1 remains open.

## Visual quality 01 — approved
Original lettering, main mockup and mine view at 720p, 1080p and 2160p. See [layers and source notes](assets/visual-01/README.md). PNG reassembly error at most 1/255 per channel. Separate alternative logo excluded.

## Visual quality 02 — approved
Fixed 5×4 frame and window masks in [assets/visual-02](assets/visual-02/README.md). Reviewed on mobile-size previews. All 20 test layouts at 720p preserved pixels outside the windows. The owner authorized merging stage 02 into main.

## Visual quality 03 — approved
Owner approved S01–S08 and authorized the merge to main. See [textures and layouts](assets/visual-03/README.md). Eight static layouts at three sizes passed coverage and boundary checks.

## Visual quality 04 — approved
Owner approved Wild, Unique Wild take 2, Scatter v3 and Vault Key for the [special symbol viewer](assets/visual-04/README.md) and authorized merging to main. Playback checked in mobile Chromium emulation.

## Visual quality 05 — approved
Owner approved the [control panel](assets/visual-05/README.md) and authorized merging to main. Chromium checks passed at 390×844, 844×390 and 1280×720. The demo retains a fixed balance and win.

## Visual quality 06
Owner verified the flicker fix and approved [reel motion](assets/visual-06/README.md) for main. Chromium passed at 390×844, 844×390 and 1280×720. The landing matched the first displayed clip frame in three consecutive Turbo repeats.

## Visual quality 07–07.3
Owner approved the [consolidated cascade build](assets/visual-07/index.html) and merge to main. The [downloadable demo](assets/visual-07/cascade.zip) includes the same game and media. Chromium checks covered Spin, Auto, Turbo, consecutive Unique Wild participation, multiplier fade, reset and drop interruption. Production math and integration 018.1 remain open.
