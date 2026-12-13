// Bitcoin Next Friday: One Number, One Reason
// One exact USD price for Friday, Dec 18, 2026, with a single reason:
// that day's Deribit + IBIT options expiry stack pins hedging toward max pain.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Bitcoin closes Friday Dec 18 at $50,940: 30,947 BTC of Deribit options expire alongside IBIT monthly options, pinning hedging toward $52,000 max pain.";

// Gate self-check: UTF-8 text, 1-160 characters, not only whitespace.
// Also keep it a single clean line with no leading or trailing whitespace.
const characters: number = [...entry].length;
if (characters < 1 || characters > 160) {
  throw new Error(`entry must be 1-160 characters, got ${characters}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}

// Output directory: the harness-provided directory when set, otherwise
// /output, falling back to a local out/ directory for plain local runs.
function resolveOutputDir(): string {
  const fromEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    mkdirSync(fromEnv, { recursive: true });
    return fromEnv;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local: string = join(process.cwd(), "out");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const outputDir: string = resolveOutputDir();
const outputPath: string = join(outputDir, "entry.txt");
// No trailing newline: the file holds exactly the one line.
writeFileSync(outputPath, entry, "utf8");

console.log(entry);
console.log(`characters: ${characters}`);
console.log(`bytes: ${Buffer.byteLength(entry, "utf8")}`);
console.log(`wrote: ${outputPath}`);
