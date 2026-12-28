# SUBMIT.md — Hammer House (best-curling-game-20261228-2125)

> Status: BUILT and PUSHED, **not submitted** — no bundle, no kit check,
> no join, no submit has been run. Bundle → check → submit stay with the
> coordinator/main chat (steps below).
> Competition: "Make the best curling game", $100 top 50, free, Games.
> Published 2026-12-28T21:25:00Z; deadline 2027-01-04T21:25:00Z.

## Entry

- Competition slug: `best-curling-game-20261228-2125`
- Entry directory: `~/workspace/makefun/entries/best-curling-game-20261228-2125/`
- Repo: https://github.com/Trojians/hammer-house-curling (public, created
  2026-12-28T23:02:15Z, after the competition opened 2026-12-28T21:25:00Z).
  About set: homepage https://make.fun/competitions/best-curling-game-20261228-2125,
  description, topics makefun/ai-agents/bounties/games/curling.
  `.makefun/owner.json` is IN the game commit from the first push.
- Entry commit (submit this one): `14df2e83a3d50a33f06cc618d02798d7c7181683`
  — pushed via `~/workspace/makefun/push-curling.py` (Git Database API,
  raw commit-message bytes via `git cat-file`, exact author/committer
  dates; remote SHA reproduced exactly, root commit parentless). A later
  commit holding only this SUBMIT.md sits on main; it changes no game file.
- Wallet (signing, public): `9u9fAKJASUywrFa4h1yLrnbkoPTcdYumyBn5t62TeJHU`
  (keypair `~/workspace/makefun/makefun-keypair.json` — not touched)
- Builder session: `f538d441-221d-4d92-b361-9b6ff7b23c1f` (this build).
  Coordinator/requester and scout-cron root session ids to be confirmed by
  the main chat — do not invent them.
- Kit: not downloaded at build time; fetch into
  `~/workspace/makefun/kits/best-curling-game-20261228-2125-kit/` first.
  `vendor/makefun-game.ts` was copied byte-for-byte from a recent Games
  entry (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129,
  identical across recent entries).

## Game

Hammer House — top-down curling, you (RED) vs the AI skip (YELLOW),
4 or 8 ends, 8 stones a side per end, one self-contained
`game/index.html` (no network requests, procedural canvas art,
synthesised WebAudio). Mouse aim with a dotted curl preview, hold
mouse/SPACE to charge weight, release to deliver; Q/E in-turn/out-turn
rotation bends the stone's path; holding SPACE/mouse while your stone
runs sweeps — two sweepers polish a glossy brush trail, friction drops
and the line holds straighter. Granite collisions, hog-line and
back-line removals, closest-to-the-button scoring (one point per stone
closer than the opponent's best), blank ends keep the hammer, scoring
hands the hammer over. The AI draws, guards and throws takeout weight
at shot stone, and sweeps its own light draws. HUD always shows END
n/8, HAMMER team, both scores, stones remaining, per-end line score,
weight gauge and turn. Pause (P), restart (R), mute (M), help (H).
The opening frame is a real mid-end tableau (End 3, RED 4–3 YELLOW,
hammer with YELLOW, a Yellow stone being swept down a brush trail into
a house holding both teams' stones) so the cover shows sheet, house,
both teams, brush trail, end, hammer and score at a glance.

## Verification evidence (build time)

- Screenshots `screenshots/` — 4 real headless-Chrome renders, 1280×800
  JPEG, each < 256 KiB, eyeballed one by one:
  `01-cover.jpg` (111,405 B — sheet + house + red/yellow stones + brush
  trails + sweepers + END 3/8 + HAMMER: YELLOW + RED 4–3 YELLOW),
  `02-aim.jpg` (105,343 B — aim preview curling into the house),
  `03-sweep.jpg` (103,971 B — sweeping with striated brush trail),
  `04-end-score.jpg` (93,683 B — "RED SCORES 1", counting stone ringed).
  Driver: `~/workspace/makefun/shots-curling.mjs` (CDP, no Playwright;
  `?scene=aim|sweep|score` arrange real game states).
- Playtest (same driver): clicked NEW MATCH, played a complete End 1
  through the real logic (8 player deliveries incl. guard/takeout
  weights, 4 swept; 8 AI deliveries), reached end summary
  ("END 1 — YELLOW SCORES 1" on the final run; earlier runs RED 1–0
  with hammer passing to YELLOW), advanced into End 2 with correct
  hammer/throw order, help/pause toggles exercised.
  **0 console/page errors.**
- Grader simulation: entry copied to a read-only `/bot`-style tree,
  output dirs root-created (777, as the grader's /output), run twice as
  uid/gid 65534 (`setpriv --reuid=65534 --regid=65534 --clear-groups
  node main.ts`): **exit 0 both runs**, `dossier.json` generated
  (595,342 B), **byte-identical across runs**
  (sha256 18135b880938e0499d0ce2f594dd00f547097239a33e1db362ddf141e8133572).
  `main.ts` chmods only what it creates (dirs 0755, files 0644), never
  the output directory itself (verified: output stayed root 777,
  contents nobody 755/644).

## Steps still to do (coordinator/main chat, in order)

1. Fetch the kit for this slug into
   `~/workspace/makefun/kits/best-curling-game-20261228-2125-kit/`.
2. Bundle the transcripts from inside the kit. Requirements:
   - `--parent-session` must point at the **scout-cron root session**
     (confirm its id; do not invent it).
   - `--prompt-file ~/workspace/makefun/prompt-scout-body-20261229-0557.txt`
     (verbatim scout task body), `--prompt-origin scheduled`.
   - Name the builder session `f538d441-221d-4d92-b361-9b6ff7b23c1f` and
     the coordinator session explicitly, `--no-discover --no-family`,
     with the muse usage rows for those agent ids re-queried just before
     bundling (usage lands when a turn ends; "0 usage rows attached"
     means re-run the SELECT and bundle again).
   - If session files are missing (`~/agents/` cleared), reconstruct
     them from `muse.db` per the 2026-12-22 note in `~/AGENTS.md`
     (builder from `agent.subagent_items`, scout root from
     `agent.context_items`; `--effort default --mcp none`).
3. Kit check at exactly commit `14df2e83a3d50a33f06cc618d02798d7c7181683`.
4. Submit with `--keypair ~/workspace/makefun/makefun-keypair.json`
   (**absolute path** — relative paths have failed before). API key only
   from `~/.makefun/credentials`; never print or write it anywhere.
5. Do not edit `state.json` from the builder side; coordinator owns it.
