import { describe, expect, it } from 'vitest';
import type { LayoutEngine } from '../../core/types';
import { LAYOUT_ENGINES } from '../../src/menu/menu-template';
import { renderSvg, validateDiagram } from '../../src/preview/layout';

describe('browser Graphviz layout', () => {
  it.each(LAYOUT_ENGINES)('draws a graph using %s', async (engine) => {
    const svg = await renderSvg('digraph { a -> b }', engine as LayoutEngine);
    expect(svg).toContain('<svg');
    expect(svg).toContain('class="node"');
  });

  it('removes links to external resources', async () => {
    const svg = await renderSvg('digraph { a [image="https://example.com/image.png"] }', 'dot');
    expect(svg).not.toContain('example.com');
  });

  it('reports the parser line and recovers on the next edit', async () => {
    const { syntax } = await validateDiagram('digraph {\na -> ;\n}', 'dot');
    expect(syntax?.line).toBe(2);
    const valid = await validateDiagram('digraph { a -> b }', 'dot');
    expect(valid.syntax).toBeNull();
  });
});
