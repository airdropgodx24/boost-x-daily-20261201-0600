// Entry copier for boost-x-daily-20261201-0600 ("Boost make.fun's newest posts on X").
//
// This program has one job: copy POSTS.json from the bot directory
// (MAKEFUN_BOT_DIR, default /bot) into the output directory
// (MAKEFUN_OUTPUT_DIR, default /output), creating the output directory
// first if it does not exist. It uses only the Node standard library,
// makes no network calls, and does not read the clock. On success it
// exits 0; on any failure it prints a clear error and exits 1.

import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

async function main(): Promise<void> {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  const sourcePath = join(botDir, "POSTS.json");
  const destPath = join(outputDir, "POSTS.json");

  await mkdir(outputDir, { recursive: true });
  await copyFile(sourcePath, destPath);
}

main().then(
  () => {
    process.exit(0);
  },
  (err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Failed to copy POSTS.json: ${message}`);
    process.exit(1);
  },
);
