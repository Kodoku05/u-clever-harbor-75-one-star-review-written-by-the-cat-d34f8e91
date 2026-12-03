import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = "1 star. Standing desk removed my lap so human could live longer. I now nap on the top stair. Prognosis unchanged.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
