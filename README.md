# TIDELEDGER — 24 species, 6 spots, 8 baits, 5 tides, 12 upgrades, 9 contracts

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/lalangweb3/tideledger-fishing-20261214/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/lalangweb3/tideledger-fishing-20261214/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A complete, original, offline fishing game in a single HTML file. Dawn light,
a wooden pier, a taut line, and a ledger that counts every catch: fish
through the day, fill the catch log, sell the cooler in the harbor shop,
buy upgrades, unlock new spots, and clear the day's contracts before the
timer runs out.

## What's inside

- **24 species** — from Dawn Sardine to the Mythic Ledger Leviathan, each
  with its own rarity, weight range, depth, colors, and coin value.
- **6 spots** — Dawn Pier, Mangrove Shade, Coral Shelf, River Mouth,
  Lantern Reef, and Storm Breakwater (later spots unlock with coins and
  hold rarer fish).
- **8 baits** — Bread Crumb to the never-lost Golden Lure; better bait
  means faster bites.
- **5 tides** — Dawn Calm, Rising Tide, High Tide, Ebb Tide, and Storm
  Surge rotate through the day and change bite odds.
- **12 upgrades** — rods, braided line, lantern, rowboat, sonar charm,
  golden hook, ledger seal, and more, each with real in-game effects.
- **9 contracts** — target species and counts that pay coin bonuses.

## How to play

1. Pick a spot on the title screen (click or keys **1–6**), press **ENTER**
   to start the day.
2. Aim with the mouse, **hold SPACE (or click)** to charge the power meter,
   release to cast. The bobber lands and fish swim visibly below.
3. When the big **!** appears, press **SPACE** fast to hook the fish.
4. **Reel minigame:** hold **SPACE/R** to reel in, release when the tension
   bar enters the red — push too hard and the line snaps. Fish surge and
   leap; ease off while they fight.
5. Every catch shows a banner (species, weight, value), raises the
   **CAUGHT** counter, and lands in the catch log and cooler.
6. Press **B** for the harbor shop: press **S** to sell the whole cooler,
   click upgrades to buy them, and check contract progress. The shop shows
   your **DAY WORTH** (coins + cooler value).
7. When the day timer ends you get a day summary — press **ENTER** for the
   next day with a fresh tide.

Controls: mouse + **SPACE** cast/reel, **R** reel, **1–6** spot,
**Q/E** bait, **B** shop, **L** log, **ENTER** start, **P** pause.
Simple WebAudio sounds (cast plip, bite alarm, reel clicks, catch arpeggio)
start after your first interaction.

## Run

Open `game/index.html` in any desktop browser — no network, no build step,
no external fonts or assets. Or build the make.fun output bundle:

```sh
node main.ts
```

This copies `game/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR`
(default `/output`) and writes `dossier.json`.

## License

MIT — see [LICENSE](LICENSE).
