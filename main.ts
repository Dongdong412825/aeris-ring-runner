// AERIS — Ring Runner — make.fun hand-in program (Node 22, standard library only).
//
// The game is the game/ folder beside this file: one static index.html that
// plays offline in a desktop browser. This program copies game/ and
// screenshots/ to /output and writes /output/dossier.json with buildDossier
// from vendor/makefun-game.ts (the kit's library, copied unchanged), which is
// the summary the judge reads. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps: only text_max_bytes shapes the dossier bytes; the
// rest make this program refuse exactly what the scorer would refuse
// (more than 4 screenshots, one over 256 KiB, game/ over its file or
// byte budget), so a local run surfaces the problem before submission.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// AERIS hand-in summary: after the dossier lands, report what shipped so a
// local run reads like a pre-flight checklist — game files, screenshots and
// the dossier size the judge will weigh.
function reportShipped(dossierBytes: number): void {
  const shots = existsSync(join(out, 'screenshots'))
    ? ['1-ring-runner.jpg', '2-title.jpg', '3-canyon-dusk.jpg', '4-landing.jpg']
        .filter((name) => existsSync(join(out, 'screenshots', name)))
    : [];
  console.log(`aeris: game/index.html + ${shots.length} screenshots + dossier.json (${dossierBytes} bytes) ready in ${out}`);
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes) to ${out}`);
  reportShipped(dossier.length);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
