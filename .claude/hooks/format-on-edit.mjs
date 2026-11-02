// PostToolUse hook for Edit/Write: runs Prettier on the edited file, with the same file types
// as the Lefthook pre-commit (lefthook.yml), so files stay formatted during a session.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";

const extensions = new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".ts",
  ".astro",
  ".json",
  ".jsonc",
  ".css",
  ".yml",
  ".yaml",
]);

const input = JSON.parse(readFileSync(0, "utf8"));
const filePath = input.tool_input?.file_path;
if (!filePath || !extensions.has(extname(filePath))) process.exit(0);

// Run Prettier's CLI with Node directly: no shell, so paths need no quoting on Windows.
const root = process.env.CLAUDE_PROJECT_DIR ?? input.cwd;
const prettier = join(root, "node_modules", "prettier", "bin", "prettier.cjs");
if (!existsSync(prettier)) process.exit(0);

spawnSync(process.execPath, [prettier, "--write", "--ignore-unknown", filePath], {
  cwd: root,
  stdio: "ignore",
});
