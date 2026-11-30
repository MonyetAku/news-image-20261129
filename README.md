# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/MonyetAku/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/MonyetAku/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

The World in One Image: Sunday 29 November 2026 — a one-page newspaper front page summing up the day's world news. Lead story: Spain votes in a snap general election, with the right and far-right Vox near a majority as housing dominates the vote. Also: Netanyahu offers Eisenkot the first turn as prime minister in a unity bid (talks end with no deal), the Duterte ICC trial begins in The Hague, Pakistan sends troops to Saudi Arabia as Houthi attacks continue, a magnitude 5.0 quake shakes Los Angeles, measles deaths fall to a historic low (WHO), plus a school blast in Afghanistan, 1,000+ migrants rescued off Crete, Taiwan votes as China watches, and Italy reach the Davis Cup final.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` checks the front-page image (`entry.png`, 1024×1024, drawn by the build script) against the competition gate — whole PNG, at most 1 MiB and 1024×1024 — and copies it, byte for byte, to `$MAKEFUN_OUTPUT_DIR/entry.png`, so both graded runs write identical bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=vqmdgqxf&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
