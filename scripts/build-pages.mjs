import { spawnSync } from "node:child_process";
import { rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
// Use webpack for consistent next/font bundling on the GitHub Linux runner.
const result = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build", "--webpack"], {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://phantom-712.github.io",
  },
});

if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

// Preserve Next's _next assets when the output is served by GitHub Pages.
writeFileSync(new URL("../out/.nojekyll", import.meta.url), "");
// The unused template resume is kept locally, outside the published site.
rmSync(new URL("../out/assets/Jonathan_Resume.pdf", import.meta.url), { force: true });
