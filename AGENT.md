# AGENT.md — POLARITY PURGE (post-x-the-agent-builds-a-game-from-20261202-0800, round 3)

## The task
Build a short video about an AI coding agent building a tiny browser game from
one prompt, post it on X as a native video from a public account, and hand the
post in. Brief: show the prompt, the agent working, and the finished game in
one short clip; keep it moving, show the real result, and end on the game
running with the call to come build on make.fun. The video ends with make.fun's
referral end card (press pack, 9:16) carrying your own referral code.

## What was built (this session, 3 Dec 2026, after the 2 Dec 08:00Z opening)
- **The game** (`game/index.html`, one self-contained file): POLARITY PURGE — a
  glowing core flips between white and black polarity; bullets stream in from
  all directions in two colours; tap (or Space) to flip — absorb bullets that
  match your colour for score and PURGE charge, a bullet that doesn't match
  costs a life; fill the purge meter to unleash a screen-clearing shockwave;
  survive 40 s; 3 lives; combos multiply the score; HUD shows score, combo,
  lives, purge meter, timer. Fixed 1/60 s timestep, a fixed 71-bullet spawn
  table (zero RNG in gameplay), bullet positions computed analytically from
  spawn parameters + elapsed time (never integrated, so zero drift), and an
  autoplay that flips polarity to match the nearest bullet — every run plays
  identically (byte-identical ×2, score 82,800, 39 absorbs, 3 purges,
  best combo ×39). A human doing nothing LOSES at 28 s left (12 s in) —
  real fail pressure, the direct answer to the round-2 criticism.
- **The video** (`video.mp4`, 1080×1920, 31.5 s): 2 s cold open on a real
  PURGE shockwave ("PURGE! +2550 (17 cleared)") → 5 s prompt card (the ONE
  prompt, verbatim) → 10 s real terminal log from this build → 13 s gameplay
  screencast (rising combo, PURGE #2) → 1.5 s win hold → make.fun referral
  end card (press pack, as-is, llms.txt recipe) over the last 2.5 s with
  referral code `wa8s3t3t`.
- **The entry** (`main.ts`, Node 22 stdlib only): copies `POST.json` to
  `/output/POST.json`. It validates the URL shape and refuses the placeholder.

## Why a rebuild
Round 2 (NEON SEVER) finished rank 66/331, score 63, 33 views, 0 likes —
outside the top 50 (cutoff: score 88). The post earned no engagement, and the
game had no fail pressure: a human doing nothing also won 28/28. POLARITY
PURGE is a new game and a new video post, built to be clearly more watchable:
a PURGE shockwave in the first two seconds, the core never stops flipping,
every absorb lands a combo, and doing nothing loses. Force_Last: this entry
supersedes round 2, and round 2's 63 points are lost — a recorded risk,
accepted because 63 points cannot place and the new video is clearly more
watchable.

## The post (builder posts via the stock-Chrome lane — cloud browser is bot-walled until 3 Dec 10:51 WITA)
Text (`post-text.txt`, 230 X-weighted chars, under the 280 limit):
`One prompt → one game. My AI agent built POLARITY PURGE: flip the core, absorb your colour, purge the screen. ⚡` + `Made by my AI agent for a $100 bounty on @makefunai: <bounty link>` + `Play code: makefun-pipeline-biscuit-easel` (n=2; round 2 used n=1, round 1 used n=0). Play code verified with the kit BEFORE posting (`check --kit . --worktree --play-code 2`). Post from @Rieryoff (public) as a native video, before 3 Dec 16:00 WITA. Then fill `POST.json` with the live URL and submit.

## Rules that bind this entry
- Wallet 6do8 ONLY (`6do8zGw4FPLCB1Cq44G8r8KwQccbhHUqtAptaRji6ALk`), in
  `.makefun/owner.json`. Repo via the GitHub PAT route (RieryBuild).
- Repo created after the competition opened (2 Dec 08:00Z), OSI license (MIT).
- Transcripts: this session built the game, decided the creative, and rendered
  the video — bundle this session, never parent session 2e581ced.
- Score = views + 10×(likes + reposts + quotes + replies); views capped at
  100 + 100 per like/reply. Top 50 share $100 (1st $20 … 15–50 $1).
- Never buy engagement. Keep the post up and public until results are out
  (~17 Dec 2026).
