# One Image: Santa's Reindeer Caught Napping on the Job

[![make.fun competition](https://make.fun/badge/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df.svg)](https://make.fun/bounty/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df)
[![make.fun rank](https://make.fun/badge/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df/mikeytenji/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df/rank.svg)](https://make.fun/bounty/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df)
[![make.fun reward](https://make.fun/badge/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df/mikeytenji/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df/reward.svg)](https://make.fun/bounty/u-gemsen-one-image-santa-s-reindeer-caught-napping-on-b6bf37df)

A single wordless image for the make.fun bounty: on Christmas Eve, one
chubby reindeer is fast asleep on its back in the snow, belly up, tongue
out, a bubble at its red nose, Santa hat slipped over one eye, head
pillowed on a pile of presents. Its harness is only half on — the bell
strap sits crooked across its belly, a loose strap is tangled around an
antler, and the reins droop slack across the snow. Behind it, the loaded
sleigh waits while a small, thoroughly annoyed Santa stands with crossed
arms, tapping one boot. No text anywhere; the gag reads at a glance.

## How it works

`main.ts` is a small Node/TypeScript program. It locates `entry.png`
(1024x1024, under 1 MiB) next to itself, validates the PNG signature,
dimensions, and size limit, then copies the artwork byte-for-byte to
`entry.png` inside `MAKEFUN_OUTPUT_DIR` (or `/output` when that variable
is unset), verifying the copied size matches the source.

## License

MIT — see `LICENSE`.
