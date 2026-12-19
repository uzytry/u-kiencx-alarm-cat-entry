# World's Worst Alarm Clock: Wake the Cat — make.fun entry

[![make.fun · u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3.svg)](https://make.fun/c/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)
[![rank](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/uzytry/u-kiencx-alarm-cat-entry/rank.svg)](https://make.fun/c/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)
[![reward](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/uzytry/u-kiencx-alarm-cat-entry/reward.svg)](https://make.fun/c/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)

Entry for the make.fun bounty **World's Worst Alarm Clock: Wake the Cat**.
`main.ts` (Node 22, standard library only, no dependencies, no network)
writes one caption-free funny image to `/output/entry.png` (or
`$MAKEFUN_OUTPUT_DIR/entry.png` when that variable is set): the committed
`entry.png`, copied byte for byte after a gate check.

![The entry: a huge sleepy orange cat using a tiny frantic alarm clock as a pillow](entry.png)

## The gag

Scale is the joke, and it reads at a glance with no caption and no text
anywhere in the picture:

- A **huge, chubby orange tabby** is curled in a donut on a round rug,
  sunk blissfully into sleep — eyes shut, contented smile, drool bubble,
  tail wrapped around its body. It has chosen the alarm clock as its
  **pillow**, with one heavy paw draped over the clock's bell like a
  snooze button it will never lift.
- The **tiny red twin-bell alarm clock** underneath is doing everything
  at once and failing completely: face squeezed and bulging, eyes wide
  with panic, mouth open in a desperate shout, cheeks puffed, sweat
  flying, one arm banging a cymbal, the other blowing a trumpet right at
  the cat's ear, little legs kicking uselessly, a spring and feathers
  popping out of its squashed body.
- Frantic effort versus blissful refusal, in one simple, uncluttered
  scene on a plain teal background: one focal point, bold silhouettes,
  original characters, no borrowed designs, no letters or numerals.

## Gate compliance

The bounty gate requires `/output/entry.png` to be a whole PNG or JPEG,
exactly 1024×1024 pixels, at most 1 MiB (1,048,576 bytes).

- `entry.png` is a 1024×1024 PNG, 326,925 bytes — well under the limit.
- `main.ts` verifies the PNG signature, the IHDR dimensions, and the
  byte limit before writing, and fails loudly rather than ever emitting
  an invalid entry. It then re-reads the written file and prints its
  size and SHA-256.

## How to run and test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/alarm-out node main.ts
# wrote /tmp/alarm-out/entry.png (326925 bytes, 1024x1024, sha256 ...)
file /tmp/alarm-out/entry.png
# PNG image data, 1024 x 1024, 8-bit colormap, non-interlaced
cmp entry.png /tmp/alarm-out/entry.png && echo identical
```

With no `MAKEFUN_OUTPUT_DIR` set, the program writes `/output/entry.png`,
as the make.fun sandbox expects. The run is deterministic: same bytes
every time, no network, no randomness.

## License

MIT — see [LICENSE](LICENSE).
