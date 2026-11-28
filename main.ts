// News-image entry for make.fun: copy the bundled entry.png to the output dir.
// Runs with no network, stdlib only, on Node 22. Deterministic: same input, same bytes out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(source);
// Gate check, same as make.fun's: PNG signature + at most 1 MiB.
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngMagic)) throw new Error("entry.png is not a PNG");
if (bytes.length > 1048576) throw new Error("entry.png is over 1 MiB");
writeFileSync(target, bytes);
console.log(`wrote ${target} (${bytes.length} bytes)`);
