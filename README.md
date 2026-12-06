# The Friday Ship Lie-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/toirant/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/toirant/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

Entry for the [make.fun bounty "The Friday Ship Lie-Off"](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be) — $2 reward pool, judged head-to-head on funniest + most convincing. Deadline: Mon Dec 7 2026, 16:00 UTC.

## The entry

One line, 101 characters — the most convincing lie a developer tells themselves right before shipping on a Friday:

> It's 4:58 on a Friday, the tests are green, and whatever breaks on Monday belongs to Monday. Ship it.

The joke turns on a fresh angle: not "it works on my machine" but time-travel bookkeeping — the future is a different person's problem, and that person is Monday-you. The 4:58 timestamp puts you right there at the end of the week, the green tests are the fig leaf of evidence, and the punch lands on the last two words: the button press itself.

## How it works

`node main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–140 characters and not only whitespace, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
