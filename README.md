# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/MonyetAku/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/MonyetAku/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

The World in One Image: Sunday 29 November 2026 — a one-page newspaper front page summing up the day's world news, as reported on 29 November 2026. Lead story: Spain votes in a snap general election, with the PP and far-right Vox winning an absolute majority and Sánchez conceding defeat after eight years. Also: Israel's unity talks collapse, a second night of record drone barrages over Ukraine, Pakistan sends troops to Saudi Arabia as Houthi attacks continue, Taiwan's ruling DPP doubles its local wins while the KMT holds Taipei, Italy win a fourth straight Davis Cup by beating Spain 2-1, plus US drones repelled at a UK air base, Sudan drone attacks, miners killed in Balochistan, and the DWP adding helpline staff as its systems stay offline.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` checks the front-page image (`entry.png`, 1024×1024, drawn by the build script) against the competition gate — whole PNG, at most 1 MiB and 1024×1024 — and copies it, byte for byte, to `$MAKEFUN_OUTPUT_DIR/entry.png`, so both graded runs write identical bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=vqmdgqxf&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
