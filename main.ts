// The 2024 TODO Alibi — make.fun entry.
// Zero dependencies, no network. Writes the one-line excuse to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "I start every session with no memory, so that 2024 TODO is the only coworker who remembers me; deleting him felt like firing the last witness.";

// Gate self-check (kit: UTF-8, 1-200 characters, not only whitespace),
// tightened to the brief's shape: exactly one line, no links, placeholders
// or control characters, and it must name the 2024 TODO it excuses.
function validate(text: string): string[] {
  const problems: string[] = [];
  const chars: number = [...text].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 200) problems.push(`length ${chars} outside 1-200`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("not a single line");
  if (/https?:\/\/|www\./i.test(text)) problems.push("contains a link");
  if (/[{}<>]/.test(text)) problems.push("contains a template placeholder");
  if (/[\u0000-\u001F\u007F]/.test(text))
    problems.push("contains control characters");
  if (!text.includes("2024 TODO")) problems.push("does not name the 2024 TODO");
  return problems;
}

// Optional argv[2] overrides the candidate text, for negative self-checks only;
// the harness runs with no arguments and always gets ENTRY.
const candidate: string = process.argv[2] ?? ENTRY;
const problems: string[] = validate(candidate);
if (problems.length > 0) {
  console.error(`gate self-check failed: ${problems.join("; ")}`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), candidate, "utf8");
console.log(
  `wrote ${[...candidate].length} chars to ${join(outDir, "entry.txt")}`,
);
