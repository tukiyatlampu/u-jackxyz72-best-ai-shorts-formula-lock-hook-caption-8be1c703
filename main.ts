// Best AI Shorts Formula: Lock, Hook, Caption — program/v1 entrypoint.
// Holds the formula as a const, validates it (one line, 1-280
// characters, hook/caption/beats/tools/locks all present) and writes
// it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole formula compressed to the 280-character gate: 0-2s hook
// frame (06:00 alarm, wallet moving, the 03:30 red as open loop) with
// its first line; a second-by-second beat map over the testnet-farm
// example (02:00 claim, 03:30 gas=0 failure, re-hook, 05:00 faucet,
// retry, 0-to-12 TEST payoff looping back to the alarm, 1s zooms as
// internal retention beats); the caption system (1-word Archivo 80
// at 80% height, yellow money, red = halt); the exact tool chain
// (OBS capture, ElevenLabs Adam voice, CapCut 1080x1920); and the
// 3 locks carried across Shorts — alarm frame, voice, captions
// fixed, only the balance changes.
const ENTRY =
  "0-2:06:00alarm,wallet+,03:30red;'I slept,AI farmed.Why red?'2-8:02:00claim;8-15:03:30gas0;15-17RH:stuck?;17-22:05:00faucet;22-27retry;27-30:0>12TEST,'tomorrow?'>alarm.CAP1wArchivo80@y80%,yellow$,red=halt.OBS>11LabsAdam>CapCut1080x1920,1s zooms.LOCKS alarm/voice/caps;bal.changes";

const CHAR_LIMIT = 280;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// Every brief element must survive the compression: hook clock and
// open loop, the three agent timestamps, re-hook, payoff, caption
// spec, tool chain, and the locks.
for (const token of [
  "0-2:",
  "06:00",
  "02:00",
  "03:30",
  "05:00",
  "RH:",
  "0>12TEST",
  "CAP1wArchivo80@y80%",
  "OBS>11LabsAdam>CapCut1080x1920",
  "LOCKS alarm/voice/caps",
]) {
  if (!ENTRY.includes(token)) {
    reject(`entry is missing a required formula element: ${token}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
