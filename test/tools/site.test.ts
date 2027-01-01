import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('builds repeatable project pages from the CLI, core and Electron contract', () => {
  const out = mkdtempSync(join(tmpdir(), 'gvjs-site-'));
  function build() {
    execFileSync(process.execPath, ['--import', 'tsx', 'tools/site/index.mjs', out]);
    return ['index.html', 'api/index.html'].map((file) => readFileSync(join(out, file), 'utf8'));
  }
  try {
    const pages = build();
    expect(build()).toEqual(pages);
    const [home, api] = pages.map((html) => new DOMParser().parseFromString(html, 'text/html'));
    expect(home.querySelector('h1')?.textContent).toBe('GraphvizJS');
    expect(home.querySelector('a[href="editor/"]')).not.toBeNull();
    expect(home.querySelector('a[href="api/"]')).not.toBeNull();
    expect(api.querySelector('a[href="../"]')).not.toBeNull();
    for (const page of [home, api]) {
      const coffee = page.querySelector('a[href="https://buymeacoffee.com/danielsimonjr"]');
      expect(coffee?.textContent).toBe('Buy me a coffee');
      expect(coffee?.getAttribute('target')).toBe('_blank');
      expect(coffee?.getAttribute('rel')).toBe('noopener');
      expect(page.querySelector('[href^="/"],[src^="/"],script[src]')).toBeNull();
    }
    const reference = api.querySelector('main')?.textContent;
    expect(reference).toContain('graphvizjs render <input.dot|-> -o <output>');
    expect(reference).toContain('--fix');
    expect(reference).toContain('graphStats(source: string): GraphStats');
    expect(reference).toContain('Parse DOT source and measure the graph it describes.');
    expect(reference).toContain('window.graphviz.renderSvg');
    expect(reference).toContain('render:svg');
    expect(reference).not.toContain('parseValidate');
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});
