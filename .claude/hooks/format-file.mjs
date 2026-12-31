// PostToolUse hook: runs AFTER Claude edits a file.
// It formats that one file with Prettier.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { isAbsolute, join, relative } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path;
if (!file) process.exit(0);

// Only touch files inside this project.
const inside = relative(root, file);
if (inside.startsWith("..") || isAbsolute(inside)) process.exit(0);

// No shell here, so a strange file name can't run as a command.
const prettier = join(root, "node_modules/prettier/bin/prettier.cjs");
const result = spawnSync(
  process.execPath,
  [prettier, "--write", "--ignore-unknown", "--", inside],
  { cwd: root, encoding: "utf8" },
);

if (result.status !== 0) {
  console.error(`Prettier could not format ${inside}:\n${result.stderr}`);
  process.exit(2);
}
