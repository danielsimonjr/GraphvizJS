# GraphvizJS — API Reference

GraphvizJS exposes three public surfaces.

1. The **`graphvizjs` CLI** — headless render / validate / format.
2. The **`GraphvizApi` contract** on `window.graphviz` in Electron and the browser.
3. The **`core/` module functions** — consumed by the CLI and the Electron main process.

The symbol counts come from `repo-tools map`. The scope is every source file of the repository, including tests and tools. The tool counts 289 exports. The tool also counts 71 interfaces, 169 functions, 22 constants and 1 class. The Verification table at the end of this document records them.

---

## Table of Contents

1. [CLI](#cli)
2. [IPC Contract (`GraphvizApi`)](#ipc-contract-graphvizapi)
3. [Core Functions](#core-functions)
4. [Value Types](#value-types)

---

## CLI

Binary: `graphvizjs` → `dist-cli/cli/index.js`. Build with `bun run build:cli`; run from
source with `bun run graphvizjs -- <args>` (tsx). Input `-` reads from stdin.

```
graphvizjs render   <input.dot|-> -o <output> [--engine E] [--format svg|png|pdf]
                     [--scale 1|2] [--pdf-page fit|letter|a4] [--pdf-orientation auto|portrait|landscape]
graphvizjs validate <input.dot|-> [--engine E] [--json] [--strict] [--fix [-o <output>]]
graphvizjs format   <input.dot|-> [-o <output>]
graphvizjs stats    <input.dot|-> [--json]
graphvizjs --help | --version
```

### `render`

Renders DOT to a file. Format is inferred from the `-o` extension unless `--format` is
given.

```bash
graphvizjs render g.dot -o g.svg
graphvizjs render g.dot -o g.png --format png --scale 2
graphvizjs render g.dot -o g.pdf --engine neato --pdf-page a4 --pdf-orientation landscape
cat g.dot | graphvizjs render - -o g.svg
```

| Flag | Values | Default |
|------|--------|---------|
| `-o`, `--output` | path (required) | — |
| `--engine` | `dot`/`neato`/`fdp`/`sfdp`/`circo`/`twopi`/`osage`/`patchwork` | `dot` |
| `--format` | `svg`/`png`/`pdf` | inferred from `-o`, else `svg` |
| `--scale` | `1`/`2` (PNG only; `2` → `pngx2`) | `1` |
| `--pdf-page` | `fit`/`letter`/`a4` | `fit` |
| `--pdf-orientation` | `auto`/`portrait`/`landscape` | `auto` |

### `validate` — the oracle

Validates DOT for **syntax** errors (Graphviz) and **structural** warnings (delimiter
balance, unknown attributes). Semantic checks also examine attribute values.

```bash
graphvizjs validate g.dot                # human output on stderr; "<name>: ok" when valid
graphvizjs validate g.dot --json         # machine-readable (see below)
graphvizjs validate g.dot --strict       # exit 1 if any structural warnings
graphvizjs validate g.dot --engine neato
graphvizjs validate g.dot --fix -o corrected.dot
```

`--fix` applies available fixes and writes DOT to the specified file or standard output.
A successful write returns 0 before the JSON and strict checks.

**`--json` output:**

```json
{
  "input": "g.dot",
  "engine": "dot",
  "valid": true,
  "syntax": null,
  "structural": [
    { "severity": "warning", "message": "Unknown attribute 'shp'", "line": 1, "column": 14 }
  ]
}
```

`valid` is `false` when there is a syntax error, or when `--strict` and any structural
warning is present. Structural findings' character offsets are converted to 1-based
`line`/`column` via `offsetToLineCol`.

### `format`

Reformats DOT (reindent + `->`/`--` spacing; literals preserved; idempotent). Writes to
`-o <path>` or stdout.

```bash
graphvizjs format g.dot -o pretty.dot
graphvizjs format g.dot                  # to stdout
cat g.dot | graphvizjs format -
```

### `stats`

Analyses DOT structure: node/edge/subgraph/cluster counts, directed?/strict?,
roots/leaves (directed only), isolated nodes, self-loops, and cycle detection. Takes no
`--engine` (it's pure — no Graphviz layout involved) and no `-o` (always prints).

```bash
graphvizjs stats g.dot                   # human, aligned label: value lines
graphvizjs stats g.dot --json            # { input, directed, strict, nodeCount, edgeCount,
                                          #   subgraphCount, clusterCount, isolated, selfLoops,
                                          #   hasCycle, roots?, leaves? }
cat g.dot | graphvizjs stats -
```

### Exit codes

| Code | Meaning |
|------|---------|
| `0` | success / valid |
| `1` | invalid DOT (syntax error, or `--strict` with warnings), or an I/O error |
| `2` | usage error (unknown flag, missing input/output) |

---

## IPC Contract (`GraphvizApi`)

Declared in `src/platform/contract.ts`, exposed on `window.graphviz` by
`electron/preload.ts`, and wrapped for renderer use in `src/platform/index.ts`.
`graph:check` compares preload calls to `ipcRenderer.invoke` with the contract and main process handlers.
Renderer wrappers and push events fall outside the check.
The [browser adapter](../../src/platform/browser.ts) implements the same interface without IPC.
File writes start downloads. Native menu and file watch methods have no effect in the browser.

```typescript
interface GraphvizApi {
  // Files & dialogs
  openTextFile(filters: DiagramFilter[]): Promise<OpenedFile | null>;   // dialog:openText
  pickSavePath(opts: { defaultPath: string; filters: DiagramFilter[] }): Promise<string | null>; // dialog:save
  readTextFile(path: string): Promise<string | null>;                   // fs:readText
  writeTextFile(path: string, content: string): Promise<void>;          // fs:writeText
  writeBinaryFile(path: string, bytes: Uint8Array): Promise<void>;      // fs:writeBinary
  confirm(message: string, opts?: ConfirmOptions): Promise<boolean>;    // dialog:confirm

  // Persistence (electron-store)
  storeGet<T>(key: string): Promise<T | undefined>;                     // store:get
  storeSet(key: string, value: unknown): Promise<void>;                 // store:set
  storeDelete(key: string): Promise<void>;                              // store:delete

  // Shell & app
  openExternal(url: string): Promise<void>;                             // shell:openExternal
  appInfo(): Promise<{ name: string; version: string }>;                // app:info

  // Watch & native menu
  setWatchedPaths(paths: string[]): Promise<void>;                      // watch:setPaths
  setMenuRecent(paths: string[]): Promise<void>;                        // menu:setRecent
  setMenuTheme(scheme: string): Promise<void>;                          // menu:setTheme
  onFileChanged(cb: (path: string) => void): () => void;                // file:changed (push)
  onMenuAction(cb: (action: string, payload?: string) => void): () => void; // menu:action (push)

  // Graphviz + DOT language (the core surface)
  renderSvg(dot: string, engine: LayoutEngine): Promise<string>;                    // render:svg
  validateDiagram(dot: string, engine: LayoutEngine): Promise<DiagramDiagnostics>;  // render:validate
  formatDot(source: string): Promise<string>;                                       // dot:format
  dotVocabulary(): Promise<DotVocabulary>;                                          // dot:vocabulary
  graphStats(source: string): Promise<GraphStats>;                                  // dot:stats
  exportRender(dot: string, engine: LayoutEngine, format: ExportFormat, options?: PdfExportOptions): Promise<Uint8Array>; // export:render
}
```

The renderer imports thin wrappers (same names) from `src/platform` rather than
touching `window.graphviz` directly — e.g. `renderSvg`, `validateDiagram`, `formatDot`,
`dotVocabulary`, `graphStats`, `exportRender`, and a `store` object.

---

## Core Functions

The CLI and Electron main process use Node imports with explicit `.js` extensions.
The desktop renderer imports only the types from `core/types`.
The [layer rules](../../tools/dependency-graph/rules.ts) list the portable functions available to the web build.

```typescript
// core/render.ts
function initGraphviz(): Promise<void>
function isGraphvizReady(): boolean
function renderDotToSvg(dotSource: string, engine?: LayoutEngine): Promise<string>
function validateDot(dotSource: string, engine?: LayoutEngine): Promise<DotValidationError | null>

// core/validate.ts
function validateDiagram(source: string, engine?: LayoutEngine): Promise<DiagramDiagnostics>

// core/format.ts
function formatDot(source: string, opts?: { indent?: string }): string

// core/structure-lint.ts
function structuralDiagnostics(source: string): StructuralDiagnostic[]

// core/semantic-lint.ts
function semanticDiagnostics(source: string): StructuralDiagnostic[]

// core/scan-dot.ts
function scanDot(source: string): Span[]
function checkBalance(source: string): { balanced: boolean; error?: { pos: number; message: string } }

// core/dot-vocab.ts
const DOT_KEYWORDS: readonly string[]
const DOT_ATTRIBUTES: readonly string[]

// core/export.ts
function exportDiagram(dot: string, engine: LayoutEngine, format: ExportFormat, options?: PdfExportOptions): Promise<ExportResult>

// core/normalize-svg.ts
interface NormalizedSvg { svg: string; width: number; height: number; }
function normalizeSvg(svg: string, padding?: number): NormalizedSvg   // Default padding is 10.

// core/parse-graph.ts
function parseGraph(source: string): GraphModel   // pure, never throws

// core/graph-stats.ts
function graphStats(source: string): GraphStats    // parseGraph(source) → computeStats
```

---

## Value Types

The value types in `core/types.ts` define the data that the desktop and browser adapters exchange with the editor.

```typescript
type LayoutEngine = 'dot' | 'neato' | 'fdp' | 'sfdp' | 'circo' | 'twopi' | 'osage' | 'patchwork';
type ExportFormat = 'png' | 'pngx2' | 'svg' | 'pdf';
type PdfPageMode = 'fit' | 'standard';
type PdfPageSize = 'letter' | 'a4';
type PdfOrientation = 'auto' | 'portrait' | 'landscape';

interface DotValidationError { message: string; line?: number; column?: number; }
interface DiagnosticFix { from: number; to: number; text: string; label: string; }
interface StructuralDiagnostic { from: number; to: number; severity: 'error' | 'warning'; message: string; code?: string; fix?: DiagnosticFix; }
interface DiagramDiagnostics { syntax: DotValidationError | null; structural: StructuralDiagnostic[]; }
interface DotVocabulary { keywords: string[]; attributes: string[]; attributeValues: Record<string, string[]>; colorAttributes: string[]; colors: string[]; }
interface PdfExportOptions { mode: PdfPageMode; pageSize: PdfPageSize; orientation: PdfOrientation; }
interface ExportResult { bytes: Uint8Array; ext: string; mime: string; }

interface GraphEdge { from: string; to: string; }
interface GraphSubgraph { name?: string; isCluster: boolean; }
interface GraphModel { directed: boolean; strict: boolean; nodes: string[]; edges: GraphEdge[]; subgraphs: GraphSubgraph[]; }
interface GraphStats {
  directed: boolean; strict: boolean;
  nodeCount: number; edgeCount: number; subgraphCount: number; clusterCount: number;
  isolated: number; selfLoops: number; hasCycle: boolean;
  roots?: number;   // directed only: in-degree 0
  leaves?: number;  // directed only: out-degree 0
}
```

Renderer-side contract helper types (`src/platform/contract.ts`): `DiagramFilter`,
`OpenedFile`, `ConfirmOptions`.

## Verification

Generated by `repo-tools map`.
Regenerate: `bun run tools:deps` · Check: `repo-tools check . --docs=docs/architecture`

The values cover every source file of the repository. Run `bun run tools:deps` to refresh both sets of reports.
The application graph keeps its IPC and layer checks. The [repository graph](repo-tools/dependency-graph.json) supplies the counts below.

| Claim | Value | Source |
|---|---|---|
| totalExports | 289 | repo-tools map: dependency-graph.json |
| totalInterfaces | 71 | repo-tools map: dependency-graph.json |
| totalFunctions | 169 | repo-tools map: dependency-graph.json |
| totalConstants | 22 | repo-tools map: dependency-graph.json |
| totalClasses | 1 | repo-tools map: dependency-graph.json |
