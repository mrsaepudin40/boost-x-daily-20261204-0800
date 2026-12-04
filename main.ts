// Boost make.fun's newest posts on X — entry program for
// boost-x-daily-20261204-0800.
//
// The entry is the X posts themselves: up to four quotes or replies from
// the one public account @mrsaepudin40, each answering a different
// @makefunai pool post in its own words, carrying make.fun / @makefunai and
// the play code makefun-beanbag-foxglove-crab, with each answered post liked
// from that same account. This program does no posting at all — it only
// hands the list of our post addresses to the grader, unchanged.
//
// It reads POSTS.json from the repository root, insists it holds between one
// and four distinct X post addresses, and writes those same bytes out to the
// output directory. Nothing the program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const rawPosts = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(rawPosts);

if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
  console.error('POSTS.json must be an object with a "posts" array.');
  process.exit(1);
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  console.error('POSTS.json "posts" must be an array.');
  process.exit(1);
}
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}.`);
  process.exit(1);
}

const addressPattern =
  /^(https?:\/\/)?(www\.|mobile\.)?(x\.com|twitter\.com)\/.+\/status\/\d+$/;
const seenIds = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string' || !addressPattern.test(entry)) {
    console.error(`Not an X post address: ${String(entry)}`);
    process.exit(1);
  }
  const id = entry.match(/\/status\/(\d+)/)?.[1];
  if (id === undefined || seenIds.has(id)) {
    console.error(`Duplicate or unreadable post address: ${entry}`);
    process.exit(1);
  }
  seenIds.add(id);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), rawPosts);
