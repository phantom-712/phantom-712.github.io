import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const common = ["--config", join(root, "feedback/wrangler.local.jsonc"), "--persist-to", join(root, ".data/feedback")];
const action = process.argv[2] || "dev";
const commands = {
  dev: ["dev", "--local", "--ip", "127.0.0.1", "--port", "8787", ...common],
  migrate: ["d1", "migrations", "apply", "DB", "--local", ...common],
  report: ["d1", "execute", "DB", "--local", ...common, "--command", "SELECT rating, COUNT(*) AS responses FROM feedback GROUP BY rating ORDER BY rating; SELECT COUNT(*) AS total, ROUND(AVG(rating), 2) AS average FROM feedback;"],
};
if (!commands[action]) throw new Error("Use dev, migrate, or report");
const result = spawnSync(process.execPath, [join(root, "node_modules/wrangler/bin/wrangler.js"), ...commands[action]], {
  cwd: root, stdio: "inherit", env: { ...process.env, CI: "true", WRANGLER_SEND_METRICS: "false" },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
