// Tiny Robot Coffee Buddy Art Jam: copy the generated portrait to the grader output.
// Deterministic: a pure file copy, byte-identical on every run. No network, no secrets.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// The file is named entry.png but holds JPEG bytes; the gate accepts a whole
// PNG or JPEG, and JPEG keeps the file small (a tie-break the rules name).
copyFileSync(join(here, "robot.jpg"), join(outputDir, "entry.png"));
const sourceSize = statSync(join(here, "robot.jpg")).size;
const destSize = statSync(join(outputDir, "entry.png")).size;
if (destSize !== sourceSize) {
  throw new Error(`copied portrait size mismatch: source ${sourceSize} bytes, destination ${destSize} bytes`);
}
