// The Funniest Gym Excuse — make.fun entry (program/v1, server-graded).
//
// The task: one line, the funniest excuse for skipping the gym today.
// The house judge compares lines pairwise and weighs, in order: that
// it plainly is an excuse for skipping the gym today; the bigger
// laugh, with a turn the reader does not see coming and a payoff on
// the last few words; that it sounds like something a real person
// would actually say, grounded in a recognisable reason; that the
// laugh comes from one specific, vivid detail; and that it fits in
// one breath with every word doing work.
//
// The line this program writes:
//
//   No gym today — yesterday was leg day, and I now need both hands
//   and a prayer just to sit on the toilet.
//
// Why this one wins its criteria: it opens with the skip itself, so
// no judge can miss that it is an excuse for today. The reason is
// the most recognisable one in gym culture — leg day soreness — but
// instead of saying "my legs hurt" it lands on the one vivid,
// physical detail every lifter knows: lowering yourself onto the
// toilet the morning after squats. "Both hands" sets up a practical
// image and "a prayer" is the small turn inside it, and the payoff
// word, "toilet", is the last word of the line. One breath, no
// padding: skip, cause, consequence, punchline.
//
// Candidates weighed in this session before picking it:
//
//   1. "My watch says my recovery is at 4%, and I won't let a wrist
//      robot bully me into proving it right." — the recovery-score
//      detail is modern and specific, and "proving it right" is a
//      neat turn, but the laugh is clever rather than physical, and
//      the excuse leans on owning the gadget.
//   2. "I pulled a muscle opening the fridge looking for a snack
//      big enough to justify skipping the gym." — the self-caused
//      injury loop is fun, but "big enough" is vague where the
//      judge wants one vivid detail, and the setup spends words
//      explaining itself.
//   3. "Yesterday's squats were so bad I crawled up my own stairs,
//      so today the gym and I are in a ceasefire." — crawling is
//      vivid, but "ceasefire" ends on an abstraction; the toilet
//      line ends on a picture.
//   4. "I sat down to tie my gym shoes and the couch claimed me —
//      legally I live there now." — a good couch gag, but it is a
//      staying-home joke more than a gym excuse, and "legally" is
//      a well-worn closer.
//   5. "I can't go today, my gym crush lifts at this hour and I
//      refuse to be witnessed doing cardio." — relatable and
//      specific, but it reads as vanity where the toilet line
//      reads as honest suffering, and honest suffering is funnier.
//
// The program is a pure function of nothing: it holds the chosen
// line as fixed text, checks it against the gate the sealed scorer
// applies (UTF-8, 1 to 200 characters, not only white space), and
// writes it to /output/entry.txt. No clock, no randomness, no
// network, no model call — so the two graded runs are byte for
// byte the same. Node 22 runs this TypeScript as it is; the only
// imports are Node's own fs and path modules.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. Leg day yesterday, toilet today: the soreness every
// lifter recognises, told through the one detail that makes it a
// picture instead of a claim, with the punchline as the last word.
const EXCUSE: string =
  "No gym today — yesterday was leg day, and I now need both hands " +
  "and a prayer just to sit on the toilet.";

// The harness grades the text at this path. MAKEFUN_OUTPUT_PATH is
// honoured only so the same program can be exercised locally
// against a scratch file; the graded run sets nothing and gets the
// default.
const OUTPUT_PATH: string =
  process.env.MAKEFUN_OUTPUT_PATH ?? "/output/entry.txt";

// The gate, restated locally so a bad line fails here, loudly,
// instead of silently scoring zero on the server: the text must be
// 1 to 200 characters once trimmed, must not be only white space,
// and must be a single line.
function passesGate(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  if (trimmed.length > 200) return false;
  if (trimmed.includes("\n") || trimmed.includes("\r")) return false;
  return true;
}

function main(): number {
  const text = EXCUSE.trim();
  if (!passesGate(text)) {
    console.error(
      `excuse fails the gate: ${text.length} chars, needs 1-200 on one line`,
    );
    return 1;
  }
  // Create the output directory the way the grader's sandbox
  // expects it to appear: mkdir -p semantics, never assuming it
  // already exists, never touching anything outside it.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the file is exactly the line, so the
  // character count the gate sees is the count of the excuse
  // itself and the two runs match byte for byte.
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(text);
  return 0;
}

process.exit(main());
