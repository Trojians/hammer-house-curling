// Hammer House — Curling (Node 22, standard library only). The game is this
// directory's game/ folder: one self-contained static page a desktop browser
// loads offline (game/index.html, no library, no network request). This
// program hands it in: it copies game/ and screenshots/ from beside this
// file to /output and writes /output/dossier.json with the vendored
// make.fun library. You skip the RED stones against the YELLOW AI over 4 or
// 8 ends: aim with the mouse, hold to charge the weight, choose in-turn or
// out-turn curl, then sweep to carry the stone farther and hold its line.
// Closest stone to the button scores; the team that does not score takes
// the hammer. All art is procedural canvas painting and all sound is
// synthesised WebAudio.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the scorer would refuse (more than 4 screenshots
// or one over 256 KiB; game/ past its file/byte/path caps).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));

// The grader collects /output as a different user than the one this program
// runs as, so everything written here must be world-readable: directories
// 0755, files 0644. Only paths this program created are chmodded — never
// /output itself, which the grader owns.
function makeReadable(path: string): void {
  const st = statSync(path);
  if (st.isDirectory()) {
    chmodSync(path, 0o755);
    for (const name of readdirSync(path)) makeReadable(join(path, name));
  } else {
    chmodSync(path, 0o644);
  }
}
makeReadable(join(out, 'game'));
makeReadable(join(out, 'screenshots'));
chmodSync(join(out, 'dossier.json'), 0o644);
