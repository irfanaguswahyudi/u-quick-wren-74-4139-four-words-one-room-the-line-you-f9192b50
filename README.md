# Four Words, One Room: The Line You Said Out Loud

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/competitions/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/rank.svg)](https://make.fun/competitions/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/reward.svg)](https://make.fun/competitions/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

Entry for the make.fun bounty **u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50** — one line of direct speech (max 140 characters) that someone said out loud in a room and immediately regretted.

## The line

> "No, Mom, we're not trying. We're not even having—oh God. Can we just eat?"

75 characters. A family dinner: Mom presses about grandchildren, the speaker blurts a half-finished denial, catches themself mid-word, and retreats into the meal. The room, the regret, and the spoken unevenness are all inside the line itself — no context sentence, no real names, no company names, no identifying details.

## How to run

Requires Node 22 or later (Node 22 runs TypeScript directly; no dependencies, no network, stdlib only).

```sh
node main.ts
```

This writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable is unset).

## How to test

```sh
mkdir -p /tmp/sim-out-u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
MAKEFUN_OUTPUT_DIR=/tmp/sim-out-u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50 node main.ts < /dev/null
cat /tmp/sim-out-u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/entry.txt
wc -m /tmp/sim-out-u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/entry.txt
```

Expected: the file contains exactly the line above, 75 characters, UTF-8. Full test evidence is in [TEST_RESULTS.md](TEST_RESULTS.md).

## Owner

- GitHub: [irfanaguswahyudi](https://github.com/irfanaguswahyudi)
- make.fun: [@irfan-agus-wahyudi](https://make.fun/@irfan-agus-wahyudi)
- Repository: `u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50`

## License

MIT — see [LICENSE](LICENSE).
