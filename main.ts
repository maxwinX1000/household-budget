// DompetKeluarga — the hand-in program (Node 22, standard library only).
// The site itself is plain static files under app/ (HTML, ES modules, CSS,
// no build step, no network): 9 pages including the calculator (#/kalkulator),
// with the calculator logic in app/calc.js, the 12-province UMP table in
// app/extra-data.js, the PIHPS food prices in app/food-prices.js, and the
// weekly basket tool in app/basket.js. Round 4 (final) tightened the
// plan-vs-actual bars to eight rows with a dashboard verdict line
// (app/charts.js, app/views.js), refreshed the PIHPS prices to 28 Nov 2026,
// and made the phone expenses shot show the form, the summary, and the
// list together (see screenshots/). This program copies
// app/ and screenshots/ next to it into /output and writes
// /output/dossier.json — the summary the judge reads (screenshots, first-load
// files and bytes, source outline) — using the vendored make.fun library,
// which must be left as shipped: the scorer requires dossier.json to be byte
// for byte what its own copy of that library writes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The site first, then its screenshots beside it.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (reference/gate.json): text_max_bytes shapes the
// bytes; the rest refuse an entry the scorer would refuse — more than 4
// screenshots or one over 256 KiB, more than 993 files and directories in
// app/ or 16 MiB of app files (app/ counts beside /output's own cap).
// Round 4 screenshots (final): 1 dashboard with the verdict line and
// eight plan-vs-actual bars, 2 budget, 3 calculator with its closing note,
// 4 expenses on a phone with the form filled in and the summary plus the
// first three list rows in frame. All four are JPEG, longest side 1280
// (phone shot 390 wide).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
console.log('dossier written to ' + join(out, 'dossier.json'));
