# AGENT.md — POLARITY PURGE (post-x r3)

Build a tiny 2D browser game from ONE prompt, make a short video about the
agent building it, post the video on X, and hand the post in.

## The one prompt

Build a tiny 2D game in one HTML file: a glowing core sits at the center and
flips between white and black polarity, bullets stream in from all directions
in two colors, tap to flip polarity — absorb bullets that match your color
for score and charge, a bullet that doesn't match costs a life, fill the
purge meter to unleash a screen-clearing shockwave, survive 40 seconds,
3 lives, combos multiply the score, neon white and black on dark, HUD
showing score, combo, lives, purge meter and timer, with a title screen
and win/lose screens.

## The game (game/index.html, single self-contained file)

- A glowing core sits at the centre of a portrait canvas and flips between
  WHITE and BLACK polarity. Tap, click, or press Enter/Space to flip.
- Bullets stream in from all directions in two colours (white / black).
  Each bullet travels on a straight line toward the core at a fixed speed;
  its position is computed analytically from its spawn parameters and the
  elapsed time, so there is zero floating-point drift between runs.
- A bullet that reaches the core while its colour matches the core's
  polarity is ABSORBED: +100 × combo points, combo +1, and the PURGE meter
  gains charge. A bullet that reaches the core while its colour does NOT
  match costs 1 life and resets the combo to zero.
- When the PURGE meter fills, a shockwave fires automatically and clears
  every live bullet on screen (+150 points each). Survive 40 seconds with
  3 lives to win. A human who does nothing loses: the opening wave is
  white (absorbed free) and the next wave is black (three hits, three lives).
- HUD shows score, combo, lives, PURGE meter, and the countdown timer.
  Title screen, win screen, and lose screen are all rendered in-game.
- Deterministic by construction: a fixed 1/60 s timestep, a fixed spawn
  table (71 bullets, zero RNG in gameplay), analytic bullet positions, and
  a seeded starfield. The same autoplay run reproduces byte-identical
  results every time.

## The video (video.mp4, 1080×1920, 9:16)

One short clip with the arc PROMPT → AGENT WORKING → FINISHED GAME RUNNING:

1. Cold-open PURGE (2 s): the shockwave clearing the screen — the hook.
2. Prompt card (~5 s): the ONE prompt on screen.
3. Agent working (~10 s): real lines from this build's log in a terminal.
4. Gameplay (~13 s): the autoplay run to the win screen.
5. Win hold (1.5 s), then the make.fun referral end card (press pack,
   9:16, as-is) over the last 2.5 s with referral code wa8s3t3t typed in.

## The post

Post the video on X from the public account @Rieryoff as a native video.
The post text carries make.fun (link) and @makefunai, plus one of the
account's play codes for this competition: makefun-pipeline-biscuit-easel
(code n=2). The post's address goes in POST.json at the repo root, as
`{"url": "https://x.com/Rieryoff/status/<id>"}` — nothing else.

## Hand-in (main.ts)

`main.ts` (Node 22, stdlib only) copies POST.json from the repository to
the output dir, byte for byte. Run it with
`MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts` and check the
output POST.json is byte-identical to the input.

## Deliverables (repo root)

- game/index.html — the game (single file)
- main.ts — the hand-in program
- POST.json — the live X post address
- video.mp4 — the posted video
- README.md — this repo's readme with the live make.fun badges
- AGENT.md — this file
- LICENSE — SPDX MIT
- .makefun/owner.json — wallet 6do8

## Checks that bind

entry_link (POST.json + play code + make.fun/@makefunai in the post text),
thinking_revised (≥2 file writes), thinking_turns (≥5), thinking_reproduces
(≥30% authored, ≤40% unwritten), run_completes + run_deterministic
(main.ts twice, byte-identical), repo_created_after_open.
