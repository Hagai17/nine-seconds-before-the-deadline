// Nine Seconds Before the Deadline — entry program.
//
// The entry itself is the X post (see post.txt and POST.json). This program
// has two jobs:
//
//   1. The one the gate requires: copy POST.json from the repository root to
//      the output directory, where the house reads it. Outside the grader's
//      container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot
//      and /output:
//        mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
//   2. A guard on the one thing that can silently ruin the entry: the post
//      text. X counts characters its own way, and a post that drifts from the
//      approved text — or overflows the limit — is a different post than the
//      one the video was made for. After copying, the program validates
//      post.txt and prints it exactly as it will appear.
//
// Standard library only; no network.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const LIMIT = 280; // the posting account is not Premium: 280 characters, hard stop

function copyPostJson(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? root;
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  try {
    copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
  } catch (err) {
    console.error(`POST.json could not be copied from ${botDir}: ${(err as Error).message}`);
    process.exit(1);
  }
  console.log(`POST.json copied to ${join(outputDir, "POST.json")}`);
}

function loadPost(): string {
  const raw = readFileSync(join(root, "post.txt"), "utf8");
  return raw.replace(/\r\n/g, "\n").replace(/\n+$/, "");
}

function checkPost(): void {
  const post = loadPost();
  const count = [...post].length; // code points, close enough for a pre-post check

  if (process.argv.includes("--count")) {
    console.log(count);
    return;
  }

  console.log("--- post text (exactly as it will appear) ---");
  console.log(post);
  console.log("----------------------------------------------");
  console.log(`characters: ${count} / ${LIMIT}`);

  const problems: string[] = [];
  if (count > LIMIT) problems.push(`over the ${LIMIT}-character limit by ${count - LIMIT}`);
  if (!post.includes("@makefunai")) problems.push("missing the @makefunai tag");
  if (!post.includes("make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600")) {
    problems.push("missing the bounty link");
  }
  if (!post.startsWith("9 seconds before the deadline.")) {
    problems.push("does not open with the countdown line");
  }

  if (problems.length > 0) {
    console.error("NOT READY TO POST:");
    for (const p of problems) console.error(` - ${p}`);
    process.exit(1);
  }
  console.log("ready to post.");
}

copyPostJson();
checkPost();
