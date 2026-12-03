import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = "1 star. Human bought a standing desk. My lap is gone. Apparently his health matters more than my entire career.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
