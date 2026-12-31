// Stop hook: runs when Claude wants to finish.
// If a test fails, Claude is sent back to fix the code.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const input = JSON.parse(readFileSync(0, "utf8"));

const vitest = join(root, "node_modules/vitest/vitest.mjs");
const result = spawnSync(
  process.execPath,
  [vitest, "run", "--passWithNoTests"],
  {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1" },
  },
);

if (result.status === 0) process.exit(0);

// Claude was already sent back once. Stop here and warn the developer,
// so it can't run in circles.
if (input.stop_hook_active) {
  console.log(
    JSON.stringify({
      systemMessage: "WARNING: tests still fail. Check them yourself.",
    }),
  );
  process.exit(0);
}

const output = `${result.stdout ?? ""}${result.stderr ?? ""}`.slice(-3000);
console.error(`Tests failed. Fix the code, not the tests.\n${output}`);
process.exit(2);
