# dependency-graph

Dev tool: static import/export analysis of the whole app — `src/`, `core/`, `cli/`,
`electron/`, plus `test/` for coverage.

## Run

    bun run graph              # regenerate docs/architecture/*
    bun run graph --include-tests
    bun run graph:check        # fail on a layer break, a runtime cycle, broken IPC, or a stale report
    bun run graph -- --impact <file>   # transitive reverse-dependencies of one file

## Outputs (committed snapshot under docs/architecture/)

- `DEPENDENCY_GRAPH.md` — modules, module-dependency table, circular-dependency
  report, unused files/exports, source↔test coverage, IPC-boundary table, stats.
- `dependency-graph.json` — the full model, machine-readable.
- `dependency-graph.mermaid` — module-level `graph LR` diagram.

`bun run graph:check` runs in CI, so the committed copy cannot drift: a stale
report or a broken rule fails the build. Regenerate with `bun run graph` and
commit the result whenever the module graph changes.

## Modules

- `scan.ts` — walk + regex-parse files (imports/exports/LOC), resolve specifiers.
- `categorize.ts` — bucket files into modules; aggregate folder-level edges.
- `analyze.ts` — cycles, unused files/exports, source↔test coverage, stats.
- `ipc.ts` — renderer↔Electron IPC-boundary check (contract ↔ preload ↔ main).
- `rules.ts` — layer-boundary rules (the hard violations `--check` fails on).
- `render.ts` — Markdown / JSON / Mermaid emitters.
- `types.ts` — the analysis model shared by the modules above.
- `index.ts` — CLI + orchestration.

## Known limits

Regex (not AST) parsing, so several constructs are approximated:

- `import.meta.glob` loads (Vite, used in `examples/` and `editor/`) are not
  static imports and are excluded from edge resolution.
- `export default` is not recorded as an export.
- Re-exports (`export { X } from './y'`) are not counted as a *use* of `y`'s
  `X`, so a symbol only consumed via a re-export barrel can show as an unused
  export (false positive).
- Combined default-plus-namespace imports (`import D, * as NS from './x'`) are
  not parsed (combined default-plus-named `import D, { N }` IS supported).
- Circular-dependency detection reports whether a cycle exists and gives one
  representative cycle per back-edge; it can under-enumerate distinct
  overlapping simple cycles.
- Scan exclusions match by directory *basename* (`dist`, `coverage`, `e2e`,
  …), so a same-named directory anywhere in the tree is skipped.
