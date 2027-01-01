import { measureGraph } from './measure-graph.js';
import { parseGraph } from './parse-graph.js';
import type { GraphEdge, GraphStats } from './types.js';

/** MemoryJS loads Node filesystem and compression APIs, so the browser supplies
 * the same index operations with Maps while sharing the graph algorithms. */
export const graphStats = (source: string): GraphStats => {
  const model = parseGraph(source);
  const incoming = new Map<string, number>();
  const outgoing = new Map<string, GraphEdge[]>();
  for (const edge of model.edges) {
    incoming.set(edge.to, (incoming.get(edge.to) ?? 0) + 1);
    const bucket = outgoing.get(edge.from);
    if (bucket) bucket.push(edge);
    else outgoing.set(edge.from, [edge]);
  }
  return measureGraph(model, {
    getIncomingCount: (id) => incoming.get(id) ?? 0,
    getOutgoingCount: (id) => outgoing.get(id)?.length ?? 0,
    getRelationsFrom: (id) => outgoing.get(id) ?? [],
  });
};
