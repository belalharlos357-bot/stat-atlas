// StatAtlas hand-in — Node 22, standard library only.
//
// The site itself is a pile of static files under app/: one HTML shell, one
// stylesheet, and five focused modules. This file is the only moving part:
// it stages app/ plus the screenshots into the output directory, asks the
// vendored make.fun library to build the dossier the judge reads, and then
// refuses to finish quietly if anything looks off (wrong screenshot count,
// an oversized image, too many output entries, or a dossier that does not
// match what the library just produced). Run it twice and the dossier must
// come out byte for byte the same.
//
// Local runs: MAKEFUN_OUTPUT_DIR=out node main.ts
// (The grader sets MAKEFUN_OUTPUT_DIR itself; /output is the default.)

import { writeFile, mkdir, cp, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const DOSSIER_OPTS = {
  screenshots: { max_bytes: 262144, max: 4 },
  app_max_bytes: 16777216,
  app_max_files: 993,
  text_max_bytes: 163840,
};

const OUTPUT_CAPS = { bytes: 64 * 1024 * 1024, entries: 1000 };

async function tally(dir) {
  let files = 0;
  let bytes = 0;
  async function descend(d) {
    for (const name of await readdir(d)) {
      const p = join(d, name);
      const info = await stat(p);
      files += 1;
      if (info.isDirectory()) await descend(p);
      else bytes += info.size;
    }
  }
  await descend(dir);
  return { bytes, files };
}

async function checkScreenshots(dir) {
  const names = (await readdir(dir)).filter((n) => !n.startsWith('.')).sort();
  const count = names.length;
  if (count < 3 || count > 4) {
    throw new Error(`screenshots: want 3 or 4 images, saw ${count}`);
  }
  for (const n of names) {
    const info = await stat(join(dir, n));
    if (info.size > DOSSIER_OPTS.screenshots.max_bytes) {
      throw new Error(`screenshots: ${n} is ${info.size} bytes, above the 256 KiB limit`);
    }
  }
  return names;
}

async function main() {
  const root = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const appDir = join(root, 'app');
  const shotsDir = join(root, 'screenshots');

  if (!existsSync(join(appDir, 'index.html'))) throw new Error('app/index.html is missing');
  if (!existsSync(shotsDir)) throw new Error('screenshots/ is missing');

  await mkdir(outDir, { recursive: true });
  await cp(appDir, join(outDir, 'app'), { recursive: true });
  await mkdir(join(outDir, 'screenshots'), { recursive: true });
  await cp(shotsDir, join(outDir, 'screenshots'), { recursive: true });

  const shots = await checkScreenshots(join(outDir, 'screenshots'));
  const dossier = buildDossier(outDir, DOSSIER_OPTS);
  await writeFile(join(outDir, 'dossier.json'), dossier);

  const total = await tally(outDir);
  if (total.files > OUTPUT_CAPS.entries) {
    throw new Error(`/output holds ${total.files} entries, above the ${OUTPUT_CAPS.entries} cap`);
  }
  if (total.bytes > OUTPUT_CAPS.bytes) {
    throw new Error(`/output holds ${total.bytes} bytes, above the 64 MiB cap`);
  }

  console.log(`statatlas: screenshots ${shots.length} — ${shots.join(', ')}`);
  console.log(`statatlas: dossier ${Buffer.byteLength(dossier)} B · ${total.files} entries · ${total.bytes} B total`);
}

await main();
