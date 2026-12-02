import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
console.log("Starting GoRoBo Instant Mobile App from:", __dirname);

const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";

const child = spawn(npmCmd, ["run", "dev"], {
  cwd: __dirname,
  stdio: "inherit",
  shell: true,
});

child.on("error", (err) => {
  console.error("Failed to start app server:", err);
});

child.on("exit", (code) => {
  console.log("App server process exited with code:", code);
});
