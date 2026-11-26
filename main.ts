import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Gravity works exactly as advertised, which is the problem: it waited until I was carrying coffee over a white shirt, then did its job perfectly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(review);
console.log(`chars: ${[...review].length}`);
