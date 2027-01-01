import {
  checkDot,
  dotToSvg,
  type LayoutEngine as SciengEngine,
} from '@danielsimonjr/sciengjs/graph';
import { semanticDiagnostics } from '../../core/semantic-lint';
import { structuralDiagnostics } from '../../core/structure-lint';
import type { DiagramDiagnostics, LayoutEngine } from '../../core/types';

/** Render and sanitize in the browser. Electron still delegates layout to its main process. */
export async function renderSvg(dot: string, engine: LayoutEngine): Promise<string> {
  // SciEngJS 1.5.1 forwards engine to Viz, but its type omits sfdp, osage and patchwork.
  // The layout integration tests exercise every editor engine against the bundled WASM.
  const { svg } = await dotToSvg(dot, undefined, engine as SciengEngine);
  return svg;
}

/** Parse without a second layout on each edit. Layout errors appear in the preview. */
export async function validateDiagram(
  source: string,
  _engine: LayoutEngine
): Promise<DiagramDiagnostics> {
  let syntax: DiagramDiagnostics['syntax'] = null;
  try {
    await checkDot(source);
  } catch (error) {
    if (!(error instanceof Error && error.name === 'RenderError')) throw error;
    syntax = {
      message: error.message,
      line: 'line' in error && typeof error.line === 'number' ? error.line : undefined,
      column: 'column' in error && typeof error.column === 'number' ? error.column : undefined,
    };
  }
  return {
    syntax,
    structural: [...structuralDiagnostics(source), ...semanticDiagnostics(source)],
  };
}
