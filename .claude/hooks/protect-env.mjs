// PreToolUse hook: runs BEFORE Claude uses a tool.
// It blocks every try to read or change a .env file.
// Exit code 2 means "blocked", and Claude sees the message.
import { readFileSync } from "node:fs";
import { basename } from "node:path";

function block(message) {
  console.error(message);
  process.exit(2);
}

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  // If we can't check it, we don't allow it.
  block("BLOCKED: the hook could not read the request.");
}

const {
  file_path = "",
  path = "",
  glob = "",
  command = "",
} = input.tool_input ?? {};

const isEnvFile = [file_path, path].some((p) =>
  basename(p).toLowerCase().startsWith(".env"),
);
// Finds ".env" and ".env.local" in a command, but not "process.env".
const mentionsEnv = /(?<!\w)\.env(?!\w)/i.test(`${command} ${glob}`);

if (isEnvFile || mentionsEnv) {
  block(
    "BLOCKED: .env files hold secrets. Don't read or change them. Ask the developer to do it.",
  );
}
