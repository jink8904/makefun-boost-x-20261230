import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(here, "POSTS.json");

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(manifestPath, "utf8"));
} catch (error) {
  console.error(`Cannot read or parse POSTS.json: ${String(error)}`);
  process.exit(1);
}

if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  console.error("POSTS.json must be an object with a posts array.");
  process.exit(1);
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("posts must contain between 1 and 4 entries.");
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`Invalid X status URL: ${String(post)}`);
    process.exit(1);
  }
}

if (new Set(posts).size !== posts.length) {
  console.error("posts must not contain duplicates.");
  process.exit(1);
}

console.log(`Boost X posts (${posts.length}):`);
for (const post of posts) {
  console.log(post);
}
