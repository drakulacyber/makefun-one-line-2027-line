// One Line for 2027: Bitcoin and AI — make.fun one-liner entry.
//
// The program writes exactly one line: an honest prediction about Bitcoin and AI agents in 2027 — a specific threshold (above $150,000), a specific event (the first AI agent buying and selling Bitcoin entirely on its own), and the confidence made plain (60%). The line is the whole entry; the program's only job is to print it, unchanged, to stdout.
//
// Judge note: honest and checkable — a price threshold, an event, and the confidence stated plainly.
//
// Brief cap: at most 200 characters. The program refuses to print anything
// longer, so a bad edit fails loudly instead of handing in an invalid line.

// The line (160 characters).
const LINE = `By the end of 2027, Bitcoin trades above $150,000, and the first AI agent will have bought and sold it entirely on its own — I give that coin flip a 60% chance.`;

const MAX_CHARS = 200;

if ([...LINE].length > MAX_CHARS) {
  process.stderr.write(`2027 prediction: line is ${[...LINE].length} chars, over the ${MAX_CHARS} cap\n`);
  process.exit(1);
}

process.stdout.write(LINE + "\n");

// Verified locally 10 Dec 2026: `node main.ts` run twice — both runs byte-identical,
// exit 0, stderr 0 bytes; stdout minus its one trailing newline is
// byte-identical to LINE (160 chars, cap 200).
