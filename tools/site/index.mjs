/** Build the project pages from the same source as the CLI and architecture reports. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  getTextOfJSDocComment,
  isFunctionDeclaration,
  isInterfaceDeclaration,
} from 'typescript/unstable/ast';
import { API } from 'typescript/unstable/sync';
import { analyzeIpcFromRoot } from '../dependency-graph/ipc.ts';
import { scanDir } from '../dependency-graph/scan.ts';
import { writeSite } from './site.mjs';

const github = 'https://github.com/danielsimonjr/GraphvizJS';
const source = (path) => `${github}/blob/master/${path}`;

function commands(file) {
  const usage = file.statements
    .flatMap((statement) => statement.declarationList?.declarations ?? [])
    .find((declaration) => declaration.name.text === 'USAGE')?.initializer.text;
  if (!usage) throw new Error('Missing CLI usage in cli/index.ts');
  return usage.split(/\n(?=graphvizjs )/).map((signature) => ({
    group: 'Command line',
    name: signature.split(' <')[0],
    signature: signature.includes(' <') ? signature : undefined,
    href: source('cli/index.ts'),
  }));
}

function methods(file) {
  const contract = file.statements.find(
    (node) => isInterfaceDeclaration(node) && node.name.text === 'GraphvizApi'
  );
  const channels = analyzeIpcFromRoot(process.cwd()).fullyWired;
  return contract.members.map((method) => ({
    group: 'Electron API',
    name: `window.graphviz.${method.name.text}`,
    signature: method.getText(),
    description: channels.find((item) => item.method === method.name.text)?.channel,
    href: source('src/platform/contract.ts'),
  }));
}

function functions(program) {
  return scanDir(process.cwd(), 'core').flatMap(({ path, exports }) => {
    const file = program.getSourceFile(resolve(path));
    return file.statements
      .filter((node) => isFunctionDeclaration(node) && exports.includes(node.name.text))
      .map((node) => {
        const comment = getTextOfJSDocComment(node.jsDoc?.at(-1)?.comment);
        return {
          group: 'Core functions',
          name: node.name.text,
          signature: file.text.slice(node.name.getStart(), node.body.getStart()).trim(),
          description: comment?.split(/\r?\n\r?\n/)[0],
          href: source(path),
        };
      });
  });
}

function reference() {
  const api = new API();
  try {
    const snapshot = api.updateSnapshot({ openProjects: [resolve('tsconfig.json')] });
    const { program } = snapshot.getProjects()[0];
    return [
      ...commands(program.getSourceFile(resolve('cli/index.ts'))),
      ...methods(program.getSourceFile(resolve('src/platform/contract.ts'))),
      ...functions(program),
    ];
  } finally {
    api.close();
  }
}

writeSite(process.argv[2] ?? 'site', {
  name: 'GraphvizJS',
  pitch: JSON.parse(readFileSync('package.json', 'utf8')).description,
  github,
  docs: source('docs/README.md'),
  features: [
    [
      'Live preview',
      'Edit DOT with syntax highlighting and autocomplete. Choose a layout engine for each tab.',
    ],
    [
      'Graph statistics',
      'Inspect nodes, edges and cycles in the desktop app or with the graphvizjs CLI.',
    ],
    ['Export diagrams', 'Save a diagram as SVG, PNG or vector PDF.'],
  ],
  install: '# In a GraphvizJS checkout on Windows\nbun install',
  quickStart: '# Run the desktop app with live reload\nbun run dev',
  entries: reference(),
});
