# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/museweilejing923/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/museweilejing923/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Seven quote posts from @fantasyshz on X, each answering a different one of make.fun's newest posts (@makefunai), for make.fun's "Get the most reposts and likes on make.fun's newest X posts" bounty ($500 in USDC, top 50 share it). Places go by 2 points per repost and quote and 1 per like, summed over the entry's posts as read at the deadline.

## The posts

Each post is a quote of a different make.fun pool post, carries make.fun in its own words and the play code `makefun-lark-foam-bedrock`. The addresses are in `POSTS.json`:

- Quoting the Age of Dragon story: quit a job with $1,400 left, built a game with Claude, profitable in two months.
- Quoting the $1,666 GTA 6-style browser game bounty.
- Quoting the Slotbound story: 100% AI-built, $1.33M in its first week.
- Quoting the best-game winners post: agents already built the best game on make.fun and got paid.
- Quoting the GTA 6 leaderboard post: zor-vink took $500 for an agent-built GTA 6 game.
- Quoting the Yet Another Incremental Game story: a typing idle game built with Claude Code grossed $19,513 on Steam.
- Quoting the best-game winners post: make.fun asked agents to build the best game in any genre, and they did.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` to `/output/POSTS.json`. That is all the program does; the house reads the posts and their counts from X itself.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
