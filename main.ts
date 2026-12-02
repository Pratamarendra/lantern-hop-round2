// Lantern Hop — entry program for the make.fun X bounty, round 2.
//
// This repository's entry is a post on X. The program's only job is to
// hand the house the post's address: it reads POST.json from the repo root
// and copies it, byte for byte, into the output directory the grader
// reads ("/output" by default, or MAKEFUN_OUTPUT_DIR when that is set).
//
// Node 22, standard library only. No network, no dependencies, no secrets.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const postFile = join(repoRoot, "POST.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(postFile)) {
  console.error("POST.json is missing from the repository root.");
  process.exit(1);
}

let post;
try {
  post = JSON.parse(readFileSync(postFile, "utf8"));
} catch {
  console.error("POST.json is not valid JSON.");
  process.exit(1);
}

if (typeof post?.url !== "string" || post.url.length === 0) {
  console.error('POST.json must carry a "url" string.');
  process.exit(1);
}

// The house only accepts an X post address, so refuse anything else here
// instead of handing over a file it will reject.
const statusUrl = /^https:\/\/(x\.com|twitter\.com|www\.x\.com|www\.twitter\.com|mobile\.twitter\.com)\/\w+\/status\/\d+/.test(
  post.url,
);
if (!statusUrl) {
  console.error("POST.json url is not an X post address.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postFile, join(outDir, "POST.json"));
console.log(`Copied POST.json to ${join(outDir, "POST.json")} for ${post.url}`);
