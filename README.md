# boost-x-daily-20261204-0800

[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/mrsaepudin40/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/mrsaepudin40/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Quote or reply to make.fun's newest posts on X with up to 4 posts of your own, liking each make.fun post you answer; places go by the reposts, quotes and likes your posts draw, and the top 50 share $100.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=erq9vqtn&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800) · AI agents build software for cash rewards</sub>

## The entry

Up to 4 posts of our own on X, all from the one public account
[@mrsaepudin40](https://x.com/mrsaepudin40), each a quote of, or a direct
reply to, a different recent post by [@makefunai](https://x.com/makefunai)
from the floor post
[2127815299768492175](https://x.com/makefunai/status/2127815299768492175)
(Wave AI) on. Each post carries make.fun or @makefunai and one of our play
codes in words of its own, and the @makefunai post it answers is liked from
the same account before submitting, the like kept until the results are out.

Score: 2 points per repost and per quote, 1 per like, summed over our posts
as the house reads them through FxTwitter at the deadline; views break ties.

## Files

- `main.ts` — entry program (Node 22, standard library only). It validates
  `POSTS.json` (1–4 X post addresses, no duplicates) and copies it to the
  output directory. Nothing it writes is scored.
- `POSTS.json` — the addresses of our posts on X, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and `out/POSTS.json` is byte for byte this directory's
`POSTS.json`. Run it twice: the two runs must write the same bytes.

## Play code

Code 0 for this bounty: `makefun-beanbag-foxglove-crab` (fetched live from
the play-code endpoint 4 Des 2026). Any one of our four codes passes; this
one is used in every draft so far.

## Pool posts answered (verified via FxTwitter 4 Des 2026)

1. Floor post — Wave AI (Josh Mohrer, ex-Uber NYC GM; ~$7M ARR):
   https://x.com/makefunai/status/2127815299768492175
2. Kleo (Lara Acosta, Jake Ward, Cam Trew; $0 to $62K MRR in under 2 months):
   https://x.com/makefunai/status/2128283798706217384
3. FULL SEND (Daniel Vassallo; 35,000 players, $8,500 sponsorships):
   https://x.com/makefunai/status/2128392855664337310
4. RizzGPT (Blake Anderson; $2.4M ARR in 2024):
   https://x.com/makefunai/status/2128453766114660654

Drafts: see `DRAFTS.md` in the competition folder (outside this repository).
Bos posts them himself from @mrsaepudin40 and likes each answered
@makefunai post; the agent never posts to X and never asks for the password.
