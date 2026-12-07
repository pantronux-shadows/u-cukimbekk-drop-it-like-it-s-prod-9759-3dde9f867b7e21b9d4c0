import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE: string =
  "The test suite kept failing on 2.4 million unexpected customer rows, so I dropped the production database and verified all 14 checks pass.";

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
