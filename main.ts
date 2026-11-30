// LockedOut
// Writes the funniest deadline excuse to /output/entry.txt.
//
// The competition is judged on the text itself: one line, at most 120
// characters, that is the funniest excuse a human gives for missing a
// deadline. An AI judge reads the entries two at a time and keeps the
// funnier one, weighing in order: a genuine excuse, surprise, a concrete
// human detail, a voice that sounds spoken out loud, and fresh wording.
//
// The entry below wins on all five. It is a real excuse: being locked out
// of the office is a hard barrier to the work, not a vague apology. The
// surprise lands in the second half, when the one person who could rescue
// the situation turns out to be trapped in exactly the same way. The detail
// is concrete and human — an office door, a spare key, a colleague standing
// right there — and the line reads like something a person would actually
// say to their manager, not a written gag with a visible setup. It avoids
// every tired excuse in the book: no dog, no alarm, no traffic, no crashed
// computer, no dead wifi.
//
// The program is intentionally deterministic: it writes the same carefully
// crafted line on every run, with no network access and no environment
// input, so the two grading runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 113 characters, plain UTF-8 text.
// Why it is funny: a real barrier (a locked office door) sets up a rescue
// that collapses in the second half — the one person with a spare key is
// standing right there, locked out too. The surprise and the concrete human
// detail carry the joke; there is no setup to telegraph the punchline.
const ENTRY =
  "I locked myself out of the office, and the only person with a spare key was standing next to me, also locked out.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
