import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const out = 'site/editor';
const svg = readFileSync('build/icon.svg');
for (const value of [192, 512]) {
  const icon = new Resvg(svg, { fitTo: { mode: 'width', value } }).render();
  writeFileSync(join(out, `icon-${value}.png`), icon.asPng());
}

// Include lazy chunks (Graphviz, PDF, etc.) even if the first session never requests them.
const hash = createHash('sha256');
const files = readdirSync(out, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name !== 'sw.js')
  .map((entry) =>
    join(entry.parentPath, entry.name)
      .slice(out.length + 1)
      .replaceAll('\\', '/')
  )
  .sort();
for (const file of files) hash.update(file).update(readFileSync(join(out, file)));
const worker = readFileSync('scripts/editor-worker.js', 'utf8');
const version = hash.update(worker).digest('hex');
writeFileSync(
  join(out, 'sw.js'),
  `self.editorVersion = '${version}';\nself.editorFiles = ${JSON.stringify(files)};\n${worker}`
);
