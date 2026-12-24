import { spawnSync } from "node:child_process";
import { join } from "node:path";

const task = process.argv[2];

if (task !== "dev" && task !== "build") {
  console.error("Usage: npm run <dev|build>");
  process.exit(1);
}

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const result = spawnSync(npmCommand, ["run", task], {
  cwd: join(process.cwd(), "SITE WEB FINAL "),
  stdio: "inherit"
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
