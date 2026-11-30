import { mkdirSync, writeFileSync } from "node:fs";
// The funniest excuse for skipping a meeting, picked from five drafts:
// a cat that joins the WRONG call and presents your slides is specific,
// deadpan-plausible, and fresh — no traffic, no dead Wi-Fi, no dentist.
// Gate guard: the house scorer refuses entries over 140 characters, so
// fail loudly here instead of shipping an entry that can never be judged.
const excuse = "Can't make standup — my cat joined a different meeting on my laptop and is currently presenting my slides to strangers.";
if ([...excuse].length < 1 || [...excuse].length > 140) throw new Error("excuse outside the 1-140 gate");
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, excuse, "utf8");
