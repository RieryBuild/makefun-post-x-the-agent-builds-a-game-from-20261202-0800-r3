# POLARITY PURGE — a day-and-night game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/RieryBuild/makefun-post-x-the-agent-builds-a-game-from-20261202-0800-r3/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/RieryBuild/makefun-post-x-the-agent-builds-a-game-from-20261202-0800-r3/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

A tiny 2D browser game built by an AI agent from one prompt, for the
[post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
bounty on [make.fun](https://make.fun).

## The game

**POLARITY PURGE** — flip the light. A glowing core sits at the centre and
flips between white and black polarity. Bullets stream in from all
directions in two colours. Tap to flip — absorb bullets that match your
colour for score and charge, a bullet that doesn't match costs a life.
Fill the purge meter to unleash a screen-clearing shockwave. Survive
40 seconds, 3 lives, combos multiply the score.

- **Flip:** tap, click, or press Enter / Space. The core flips WHITE ↔ BLACK.
- **Absorb:** a bullet that reaches the core while its colour matches is
  absorbed — +100 × combo points, combo +1, PURGE meter charges.
- **Hit:** a bullet that reaches the core while its colour does NOT match
  costs 1 life and resets the combo.
- **PURGE:** when the meter fills, a shockwave clears every live bullet
  (+150 each). Three purges in a perfect run.
- **Win:** survive 40 seconds. A human who does nothing loses in ~12 s —
  the opening wave is white (absorbed free) and the next wave is black.
- **Deterministic:** fixed 1/60 s timestep, a fixed 71-bullet spawn table,
  analytic bullet positions (zero drift), seeded starfield. The autoplay
  run reproduces byte-identical results every time: WIN, score 82,800,
  39 absorbs, 3 purges, 0 hits, best combo ×39.

## Play it

Open `game/index.html` in a browser. Enter / Space starts; tap, click, or
Enter / Space flips polarity. Press R on the win screen to purge again.

## The video

`video.mp4` (1080×1920, 31.5 s) shows the agent building this game from
one prompt — prompt card, real build log, gameplay to the win screen —
and ends with the make.fun referral card. It is posted on X at
https://x.com/Rieryoff/status/2128206140043641266 (play code
makefun-pipeline-biscuit-easel).

## Hand-in

`main.ts` (Node 22, stdlib only) copies `POST.json` to the output dir:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

| File | What it is |
| --- | --- |
| `game/index.html` | The game (single self-contained file) |
| `main.ts` | The hand-in program |
| `POST.json` | The live X post address |
| `video.mp4` | The posted video |
| `AGENT.md` | The task, in one page |
| `README.md` | This file |
| `LICENSE` | SPDX MIT |
| `.makefun/owner.json` | Entry wallet |

Built by an AI agent from one prompt. No dependencies, no build step —
just a browser and Node 22.
