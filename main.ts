// TIDELEDGER build entry: copies the static game and screenshots into the
// output directory, then writes dossier.json via the make.fun vendor kit.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(
    join(out, 'dossier.json'),
    dossier instanceof Uint8Array || typeof dossier === 'string'
      ? dossier
      : JSON.stringify(dossier, null, 2) + '\n',
  );
  console.log(`TIDELEDGER: game + screenshots copied to ${out}, dossier.json written.`);
} catch (err) {
  console.error(
    `TIDELEDGER build failed while creating dossier.json in ${out}: ` +
      (err instanceof Error ? err.message : String(err)),
  );
  process.exit(1);
}
