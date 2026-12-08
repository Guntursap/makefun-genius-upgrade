import { writeFileSync, mkdirSync } from "node:fs";

// One packet, one genius upgrade. Gate: 1-180 chars, UTF-8.
// One concrete, real-world upgrade; judged on vividness and originality.
const ENTRY =
  "Stir a spoonful of chilli-crisp peanut butter into the broth — it melts into smoky, nutty richness that turns 30-cent noodles into a bowl worth queuing for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
