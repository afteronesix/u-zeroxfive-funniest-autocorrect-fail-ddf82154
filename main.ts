import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun — Funniest Autocorrect Fail (u-zeroxfive).
// One line, under 200 characters, that reads as a funny autocorrect fail
// and nothing else. Winner of a self-judged pairwise bracket over 8
// candidates, scored against the judge's published criteria:
//  1. it IS a one-line autocorrect fail;
//  2. funny on first read, with a clear and surprising wrong word
//     (bread -> bride);
//  3. reads as a real slip, a plausible autocorrect swap of two common
//     words of similar shape, not a constructed joke;
//  4. clear without explanation, fits in one line;
//  5. the wrong word is specific and original, not a generic typo.
const LINE =
  "I texted my wife 'buy bread' and autocorrect sent 'buy a bride.' We're getting married again on Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The gate scores /output/entry.txt valid only at 1..199 characters.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1..199 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
