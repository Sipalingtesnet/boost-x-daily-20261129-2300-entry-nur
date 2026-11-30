// make.fun bounty entry program (program/v1), written from scratch for
// boost-x-daily-20261129-2300 ("Boost make.fun's newest posts on X") for account @nurkhalifa23.
//
// The contract the house runs: copy POSTS.json from the bot directory to the output directory,
// print nothing on success, exit 0, and write the same bytes on every run. Nothing this program
// writes is scored — the house reads POSTS.json from the submitted repository and the posts from X.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const POSTS_FILE = 'POSTS.json';

/** Read the entry's post list and check it is the {"posts": [...]} shape the rules require. */
function readPostList(dir: string): string {
  const path = join(dir, POSTS_FILE);
  let text: string;
  try {
    text = readFileSync(path, 'utf8');
  } catch (err) {
    throw new Error(`${POSTS_FILE} is not readable in ${dir}: ${(err as Error).message}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    throw new Error(`${POSTS_FILE} in ${dir} is not JSON: ${(err as Error).message}`);
  }

  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`${POSTS_FILE} must be a JSON object holding a "posts" list`);
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error(`${POSTS_FILE} must hold a "posts" list, not ${typeof posts}`);
  }
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`${POSTS_FILE} must name 1 to 4 posts, this one names ${posts.length}`);
  }
  for (const [i, item] of posts.entries()) {
    if (typeof item !== 'string' || item.trim() === '') {
      throw new Error(`${POSTS_FILE} item ${i + 1} is not a non-empty string`);
    }
  }

  // Hand the bytes on untouched: a copy of the file exactly as the repository holds it.
  return text;
}

function main(): number {
  try {
    const postsText = readPostList(botDir);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, POSTS_FILE), postsText);
    return 0;
  } catch (err) {
    process.stderr.write(`main.ts: ${(err as Error).message}\n`);
    return 1;
  }
}

process.exit(main());
