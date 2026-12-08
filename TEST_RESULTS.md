# Test results

Real local run, Node v24.22.1, 2026-12-09.

## Run

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703 node main.ts`

Output (stdout, exit 0):

```
0-2:06:00alarm,wallet+,03:30red;'I slept,AI farmed.Why red?'2-8:02:00claim;8-15:03:30gas0;15-17RH:stuck?;17-22:05:00faucet;22-27retry;27-30:0>12TEST,'tomorrow?'>alarm.CAP1wArchivo80@y80%,yellow$,red=halt.OBS>11LabsAdam>CapCut1080x1920,1s zooms.LOCKS alarm/voice/caps;bal.changes
```

- Exit code 0, zero errors.
- `cmp` of the written `entry.txt` against the repo `entry.txt`:
  identical.
- Python check of the written file: 278 characters, 278 UTF-8 bytes
  (pure ASCII, so the cap holds under either counting), 1 line, no
  trailing newline (gate: 280 characters).
- `.makefun/owner.json`: 58 bytes, wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–280 characters, any line break, edge/only whitespace, double
spaces, and any missing brief element (hook window, 06:00/02:00/
03:30/05:00 clocks, re-hook, payoff, caption spec, tool chain,
locks). After writing, it reads `entry.txt` back and fails if the
round-trip differs.
