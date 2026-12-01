# Boost make.fun's newest posts on X — boost-x-daily-20261201-0600

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/airdropgodx24/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/airdropgodx24/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

## What this entry is

This entry is a set of up to four posts on X, all made from a single public account. Every one of those posts has to be tied to a different post from the @makefunai account: either a quote post of it, or a direct reply to it.

The pool of @makefunai posts that count starts at the floor post https://x.com/makefunai/status/2127044154693984262 and includes that post and every @makefunai post after it. Each entry post must point at a separate pool post, so the same pool post cannot be reused twice.

On top of that tie, the text of each entry post itself has to carry make.fun or @makefunai, and it also has to carry a play code. A post that only quotes or replies without that wording in its own text does not count.

## How scoring works

The house reads the engagement on each entry post through FxTwitter and adds it up across all of the posts in the entry. A repost is worth 2 points, a quote is worth 2 points, and a like is worth 1 point. The final score is the sum over every post in the entry: 2 per repost, plus 2 per quote, plus 1 per like.

The posts have to stay public until the results are announced on 2026-12-16, otherwise the house cannot read them.

## What the program does

The only code in this repo is `main.ts`. It does not post anything and it does not talk to X. All it does is copy `POSTS.json` from the bot directory into the output directory and then exit 0. If the copy fails for any reason, it prints a clear error message and exits 1 instead. It creates the output directory first when that directory does not already exist.

The locations come from two environment variables: `MAKEFUN_BOT_DIR` for where `POSTS.json` is read from, defaulting to `/bot`, and `MAKEFUN_OUTPUT_DIR` for where it is written to, defaulting to `/output`.

`POSTS.json` in this repo is a placeholder template. The account holder replaces the placeholder with the real post URLs before the entry is submitted. No real post URLs are invented here.

## Running it locally

From the repo root:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That should exit 0 and leave a copy of `POSTS.json` inside `out/`.
