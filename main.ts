// Lantern Hop — make.fun X bounty round 2 entry program.
//
// The entry itself is a post on X; this repository only hands the house
// the post's address. This program reads POST.json from the repository
// root and copies it, unchanged, into the output directory the harness
// grades ("/output" by default, or MAKEFUN_OUTPUT_DIR when that is set).
//
// Standard library only. No network, no dependencies.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "POST.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(source)) {
  console.error("POST.json is missing from the repository root.");
  process.exit(1);
}

// The house reads the post's address from this file, so make sure it is
// valid JSON carrying a url before handing it over.
let post;
try {
  post = JSON.parse(readFileSync(source, "utf8"));
} catch {
  console.error("POST.json is not valid JSON.");
  process.exit(1);
}
if (typeof post?.url !== "string" || post.url.length === 0) {
  console.error('POST.json must carry a "url" string.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POST.json"));
console.log(`Wrote ${join(outDir, "POST.json")} for ${post.url}`);
