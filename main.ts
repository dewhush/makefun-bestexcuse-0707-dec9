import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const excuse =
  "Done Friday, but it's on the desktop of the laptop I gave the new hire Monday, and asking for it back felt ruder than being late.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), `${excuse}\n`);
