import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Solana One-Liner: one line of copy pitching Solana to someone who
// has never used the network. Gate: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, not only white space.
const ENTRY =
  "Solana settles before your coffee cools — fast, cheap, and open to anyone with a phone.";

// Gate guard: the competition's sealed scorer accepts only UTF-8 text of
// 1 to 200 characters, not only white space. Refuse to write anything
// outside the gate instead of submitting an entry that can never be judged.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry fails the 200-character gate: ${ENTRY.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
