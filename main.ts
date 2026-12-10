// u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc — entrypoint.
// Node 22, standard library only. Writes a short letter to the author's
// future self about one crypto lesson worth remembering to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or to /output/entry.txt when the
// variable is unset. The output directory is created first so the write
// also works on a fresh path rather than only on the grader's /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 249 characters, inside the 500-character cap.
const LINE =
  "Dear future me: remember the night you sold at the bottom because the chart scared you more than your own plan did — the lesson wasn't to be braver, it was to write the plan down before the fear arrives, so next time you follow ink instead of panic.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

// The letter stays a letter: one remembered night, one cost, and one
// concrete habit for the future self to hold on to.
