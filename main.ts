// POLARITY PURGE — a make.fun video-on-X entry (Node 22, standard library only).
//
// The entry IS the post: an AI agent built a tiny browser game
// ("POLARITY PURGE") from ONE prompt, filmed the build, and posted the video
// natively on X from a public account with make.fun / @makefunai and the play
// code in the text. This program's only job is to hand POST.json to the gate:
// it reads the file from the repository root, checks the address really is an
// X post, and writes it to /output/POST.json. Nothing this program writes
// about the post is scored — the house reads the post's views and interactions
// from X itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_FILE = join(BOT_DIR, 'POST.json');

// An X post address, as X shows it:
//   https://x.com/<handle>/status/<digits>
// (twitter.com, with or without www./mobile., reads the same way.)
const X_POST = /^https:\/\/(x\.com|twitter\.com|www\.x\.com|www\.twitter\.com|mobile\.twitter\.com)\/[^/]+\/status\/\d+$/;

function die(message: string): never {
  console.error(message);
  process.exit(1);
}

function main(): void {
  if (!existsSync(POST_FILE)) die(`POST.json is missing from ${BOT_DIR}`);
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(POST_FILE, 'utf8'));
  } catch (err) {
    die(`POST.json could not be parsed: ${(err as Error).message}`);
  }
  const url = (parsed as { url?: unknown }).url;
  // Refuse anything that is not a real X post address, so a bad entry fails
  // loudly here instead of reaching the gate.
  if (typeof url !== 'string' || !X_POST.test(url)) {
    die(`POST.json url is not a valid X post address: ${String(url)}`);
  }
  // The starter ships a placeholder address; refuse it explicitly, so a slip
  // can never hand in a post that does not exist yet.
  if (url.includes('PLACEHOLDER') || url.includes('<handle>') || url.includes('<id>')) {
    die('POST.json still holds the starter placeholder address — fill in the live X post URL first.');
  }
  mkdirSync(OUT_DIR, { recursive: true });
  // Copy the file byte-for-byte, so the handed-in post is exactly the one
  // in the repository (and two runs produce byte-identical output).
  copyFileSync(POST_FILE, join(OUT_DIR, 'POST.json'));
  // Confirmation line so the run log shows exactly which post was handed in.
  console.log(`POLARITY PURGE entry handed in: ${url}`);
}

main();
