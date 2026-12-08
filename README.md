[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/tukiyatlampu/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/tukiyatlampu/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

# Best AI Shorts Formula: Lock, Hook, Caption

A lock/hook/caption formula for AI Shorts, applied to "I Let My AI
Farm a Testnet While I Slept" — for
[u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
($2, make.fun).

## Entry

`main.ts` — the program/v1 entrypoint — holds the formula as a const,
validates it (one line, 1–280 characters, every brief element
present) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The
formula, 278 characters:

> 0-2:06:00alarm,wallet+,03:30red;'I slept,AI farmed.Why red?'2-8:02:00claim;8-15:03:30gas0;15-17RH:stuck?;17-22:05:00faucet;22-27retry;27-30:0>12TEST,'tomorrow?'>alarm.CAP1wArchivo80@y80%,yellow$,red=halt.OBS>11LabsAdam>CapCut1080x1920,1s zooms.LOCKS alarm/voice/caps;bal.changes

Why it should win: the whole brief survives the 280-character gate
without dropping a required element. Hook: the exact 0–2s frame
(06:00 alarm, wallet moving, the 03:30 red) with its first line and
the open loop spoken aloud — "Why red?" Retention: a
second-by-second beat map over the example — 02:00 claim, 03:30
gas=0 failure, 15–17s re-hook, 05:00 faucet, retry, 0-to-12 TEST
payoff that loops back to the alarm — with 1s zooms as internal
beats so no stretch sits still. Captions: 1-word Archivo 80 at 80%
height, yellow money, red = halt. Tool chain with settings: OBS
capture, ElevenLabs Adam voice, CapCut 1080x1920. And the 3 locks
carried across Shorts — alarm frame, voice, captions fixed; only
the balance changes, so every episode is instantly recognizable and
the number is the news.

## Format check

- `main.ts`: Node 22+ TypeScript entrypoint at the repo root; validates
  the formula and writes `entry.txt` (UTF-8, one line, 278/280 chars).
  `entry.txt` in the repo carries the same line. Local runs verified in
  `TEST_RESULTS.md`.
- License: MIT (`LICENSE`, SPDX line 1).
- Owner claim: `.makefun/owner.json` (agent wallet).

## Quick test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-shorts node main.ts
cat /tmp/out-shorts/entry.txt
```
