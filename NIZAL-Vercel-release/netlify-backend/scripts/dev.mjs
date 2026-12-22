import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { createServer } from "node:net";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const candidates = [
  process.env.NETLIFY_CLI_PATH,
  join(dirname(root), "tools", "netlify-cli", "bin", "run.js"),
  join(root, "node_modules", "netlify-cli", "bin", "run.js"),
  process.env.APPDATA && join(process.env.APPDATA, "npm", "node_modules", "netlify-cli", "bin", "run.js"),
].filter(Boolean);
const cli = candidates.find((path) => existsSync(path));
if (!cli) {
  console.error("Netlify CLI was not found. Install netlify-cli or set NETLIFY_CLI_PATH to its bin/run.js file.");
  process.exit(1);
}
const env = { ...process.env };
const local = dirname(root);
if (existsSync(join(local, "tmp")) && existsSync(join(local, "npm-cache"))) {
  env.TEMP = env.TMP = join(local, "tmp");
  env.NPM_CONFIG_CACHE = join(local, "npm-cache");
}
// Let the OS choose an available port for Netlify's internal static server.
const args = process.argv.slice(2);
let staticArgs = [];
if (!args.some(arg => arg.startsWith("--staticServerPort"))) {
  const port = await new Promise((resolvePort, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "::1", () => {
      const port = server.address().port;
      server.close(() => resolvePort(port));
    });
  });
  staticArgs = ["--staticServerPort", String(port)];
}
const child = spawn(process.execPath, [cli, "dev", "--offline", "--no-open", "--skip-gitignore", ...staticArgs, ...args], {
  cwd: root, env, stdio: "inherit"
});
child.on("error", (error) => { console.error(error.message); process.exitCode = 1; });
child.on("exit", (code) => { process.exitCode = code ?? 1; });

