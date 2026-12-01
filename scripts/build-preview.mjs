import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const result = spawnSync(process.execPath, ["scripts/build-pages.mjs"], {
  cwd: root, stdio: "inherit", env: {
    ...process.env,
    NEXT_PUBLIC_SITE_URL: "http://localhost:3101",
    NEXT_PUBLIC_FEEDBACK_ENDPOINT: "http://127.0.0.1:8787/api/feedback",
  },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
