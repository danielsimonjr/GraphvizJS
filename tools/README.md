# tools/

Developer tools. Each tool has its own folder and its own `package.json` script. Nothing here
runs in the shipped app.

| Tool | Folder | Script | What it does |
| --- | --- | --- | --- |
| dependency-graph | `tools/dependency-graph/` | `bun run graph`, `bun run graph:check`, `bun run graph -- --impact <file>` | Scans `src/`, `core/`, `cli/`, `electron/` and (on request) `test/`, builds the module import graph, and checks the architecture rules: layer boundaries, runtime cycles and IPC wiring. `graph` writes the reports to `docs/architecture/`; `graph:check` writes nothing and exits non-zero on a violation or a stale report. |
| docs-check | `tools/docs-check/` | `bun run docs:check` | Fails when a module or a fully-wired IPC channel has no entry in the hand-written architecture docs. Reuses `buildAnalysis` from the dependency-graph tool, so both guards read one source of truth. |
| site | `tools/site/` | `bun run docs:site` | Builds the [website](../docs/README.md#website) and reference from TypeScript source and the dependency graph tools. |

`bun run graph:check` runs as its own CI step. The docs guard runs in CI through
`test/tools/docs-check.test.ts`, which `bun run test` executes.

- [dependency-graph/README.md](dependency-graph/README.md) — inputs, outputs, module map, known
  limits of the regex parser.
- `docs-check/index.ts` carries its contract in the file header.
