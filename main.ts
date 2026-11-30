// The One-Liner Room: Funniest Programmer Joke — make.fun bounty
// Writes one line of programmer comedy to /output/entry.txt.
// Gate: exactly one line, 1-140 characters, not only whitespace;
// the validator below enforces all three before writing.
// The joke turns on recursion: the punchline repeats itself, the
// same way a recursive function keeps calling itself — and the
// repetition IS the joke, landing in the last few words.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A programmer joke about recursion, told in one line. The setup
// sounds like an ordinary story, then the ending does what
// recursion does: it calls itself again. And again. And again.
const MESSAGE =
  "I told my code a joke about recursion. It laughed, then told the same joke again. And again. And again.";

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 140) {
  console.error(`entry must be 1-140 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), MESSAGE);
console.log(`wrote ${MESSAGE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(MESSAGE);
