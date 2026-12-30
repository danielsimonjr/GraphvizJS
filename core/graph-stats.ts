import { RelationIndex } from '@danielsimonjr/memoryjs/utils';
import { measureGraph } from './measure-graph.js';
import { parseGraph } from './parse-graph.js';
import type { GraphModel, GraphStats } from './types.js';

/**
 * Measure a parsed graph and return its counts and flags.
 * The result has roots and leaves only for directed graphs.
 *
 * @param model - The parsed graph to measure, from parseGraph.
 * @returns The counts and flags for the graph.
 */
export function computeStats(model: GraphModel): GraphStats {
  // MemoryJS indexes both endpoints by edge identity. Preserve each parallel
  // edge independently, including repeated references in a caller-built model.
  const index = new RelationIndex();
  for (const { from, to } of model.edges) {
    index.add({ from, to, relationType: model.directed ? '->' : '--' });
  }
  return measureGraph(model, index);
}

/**
 * Parse DOT source and measure the graph it describes.
 * The function does not throw on malformed source.
 *
 * @param source - The DOT source text to measure.
 * @returns The counts and flags for the graph.
 */
export function graphStats(source: string): GraphStats {
  return computeStats(parseGraph(source));
}
