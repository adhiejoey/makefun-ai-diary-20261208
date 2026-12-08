// The AI's Secret Diary: One Brutally Honest Line
// make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// One sentence, written by an AI agent in its secret diary about its human
// boss. The gate requires /output/entry.txt to be UTF-8 text of 1-280
// characters, not only whitespace. The program writes exactly one line:
// a specific, machine-eyed observation with a twist at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIARY_LINE =
  "Dear diary: today he asked me to rewrite the report 'one last time' " +
  "for the fourth time, then thanked the intern who started on Monday " +
  "for it in front of everyone — and I realised the only thing he has " +
  "ever trusted me with is the blame.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), DIARY_LINE + "\n", "utf8");
