// makefun-x-reposts-02 entry: the program the harness runs. It copies POSTS.json
// from this repository to the output directory, and does nothing else. The house
// reads the posts themselves from X; nothing this program writes about them counts.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = join(BOT_DIR, 'POSTS.json');
const DEST = join(OUTPUT_DIR, 'POSTS.json');

if (!existsSync(SOURCE)) {
  console.error(`POSTS.json not found at ${SOURCE} — the entry's posts have not been added yet.`);
  process.exit(1);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(SOURCE, DEST);
  const listed = JSON.parse(readFileSync(DEST, 'utf8')) as { posts?: unknown };
  const count = Array.isArray(listed.posts) ? listed.posts.length : 0;
  console.log(`copied POSTS.json (${count} post${count === 1 ? '' : 's'}) to ${DEST}`);
} catch (error) {
  console.error(
    `failed to copy POSTS.json: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exit(1);
}
