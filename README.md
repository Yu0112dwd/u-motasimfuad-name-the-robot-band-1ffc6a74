# Name the Robot Band

[![make.fun](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
[![Rank](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/Yu0112dwd/u-motasimfuad-name-the-robot-band-1ffc6a74/rank.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
[![Reward](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/Yu0112dwd/u-motasimfuad-name-the-robot-band-1ffc6a74/reward.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)

Entry for the [make.fun bounty "Name the Robot Band"](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74) ($3 total, top 10 places paid).

## The entry

> The Buffering Boys — a boy band of loading robots whose hit single "Please Wait…" has been number one for three years and still hasn't finished.

One line, 144 characters — a robot boy band whose biggest hit is, fittingly, still loading.

## How it works

`main.ts` (Node 22, standard library only, no network) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The output is fully deterministic: run it twice and the bytes are identical.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
