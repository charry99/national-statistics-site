// Bharat in Numbers — hand-in program (Node 22, standard library only).
//
// The entry is the static site in app/ plus its screenshots in screenshots/.
// This program stages both into the output directory and writes dossier.json
// using buildDossier from the vendored make.fun library, so the dossier the
// judge reads is exactly the one the scorer rebuilds.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Stage the site and its screenshots side by side in the output.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
const shotsDir = join(repoRoot, "screenshots");
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
}

// Caps mirror the gate's: 160 KiB of dossier text, at most 4 screenshots of
// 256 KiB each, at most 993 entries / 16 MiB under app/.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log("dossier.json written to " + outputDir);
