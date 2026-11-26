// Name the Robot Band
// make.fun bounty: u-motasimfuad-name-the-robot-band-1ffc6a74
// Writes one robot band name plus its hit song, exactly one line,
// to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes. The band name and the
// hit-song line are one joke: a boy band that never finishes loading.
const ENTRY =
  "The Buffering Boys — a boy band of loading robots whose hit single \"Please Wait…\" has been number one for three years and still hasn't finished.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
