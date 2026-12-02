import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// POLARITY PURGE entry hand-in: copy POST.json to the output dir, byte for byte.
// The bot dir holds the repository (POST.json at its root); the output dir is
// where the grader reads the handed-in post address from.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postPath = join(botDir, "POST.json");
const post = JSON.parse(readFileSync(postPath, "utf8"));

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));

console.log("POLARITY PURGE entry handed in: " + post.url);
