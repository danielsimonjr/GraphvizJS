import type { GraphEdge, GraphModel, GraphStats } from './types.js';

/** The read-only part of a relation index needed for graph statistics. */
export interface EdgeIndex {
  getIncomingCount(id: string): number;
  getOutgoingCount(id: string): number;
  getRelationsFrom(id: string): GraphEdge[];
}

/** Kahn's algorithm leaves nodes unvisited exactly when a directed cycle exists. */
function hasDirectedCycle(nodes: string[], index: EdgeIndex): boolean {
  const pending = new Map<string, number>();
  const ready: string[] = [];
  for (const id of nodes) {
    const degree = index.getIncomingCount(id);
    if (degree === 0) ready.push(id);
    else pending.set(id, degree);
  }
  while (ready.length > 0) {
    const node = ready.pop()!;
    for (const { to } of index.getRelationsFrom(node)) {
      const degree = pending.get(to)! - 1;
      if (degree === 0) {
        pending.delete(to);
        ready.push(to);
      } else {
        pending.set(to, degree);
      }
    }
  }
  return pending.size > 0;
}

/** Union-find: true if the undirected graph has a cycle (incl. self-loop / parallel edge). */
function hasUndirectedCycle(nodes: string[], edges: GraphEdge[]): boolean {
  const parent = new Map<string, string>();
  const ensure = (x: string): void => {
    if (!parent.has(x)) parent.set(x, x);
  };
  const find = (x: string): string => {
    let root = x;
    while (parent.get(root) !== root) root = parent.get(root)!;
    let cur = x;
    while (parent.get(cur) !== root) {
      const nxt = parent.get(cur)!;
      parent.set(cur, root);
      cur = nxt;
    }
    return root;
  };
  for (const n of nodes) ensure(n);
  for (const { from, to } of edges) {
    if (from === to) return true; // self-loop
    ensure(from);
    ensure(to);
    const rf = find(from);
    const rt = find(to);
    if (rf === rt) return true; // closes a cycle (a parallel edge does too)
    parent.set(rf, rt);
  }
  return false;
}

/**
 * Compute graph statistics using a relation index populated from the same model.
 * Nodes with no incident edges are both roots and leaves in directed graphs.
 */
export function measureGraph(model: GraphModel, index: EdgeIndex): GraphStats {
  const { directed, strict, nodes, edges, subgraphs } = model;
  let isolated = 0;
  let roots = 0;
  let leaves = 0;
  for (const id of nodes) {
    const incoming = index.getIncomingCount(id);
    const outgoing = index.getOutgoingCount(id);
    if (incoming === 0) roots++;
    if (outgoing === 0) leaves++;
    if (incoming === 0 && outgoing === 0) isolated++;
  }
  return {
    directed,
    strict,
    nodeCount: nodes.length,
    edgeCount: edges.length,
    subgraphCount: subgraphs.length,
    clusterCount: subgraphs.filter((s) => s.isCluster).length,
    isolated,
    selfLoops: edges.filter((e) => e.from === e.to).length,
    hasCycle: directed ? hasDirectedCycle(nodes, index) : hasUndirectedCycle(nodes, edges),
    ...(directed ? { roots, leaves } : {}),
  };
}
