# GraphvizJS — Project Overview

A **web and Electron desktop editor for Graphviz DOT diagrams** with live preview, syntax
highlighting, inline linting, and SVG, PNG, and PDF export. The desktop app ships for Windows only
(NSIS installer). On the desktop, all Graphviz work runs headlessly in a Node-only `core/`. This work includes the
DOT-to-SVG render, the validation, the export, and the pure DOT language tooling (scanner,
vocabulary, structural lint, formatter). The desktop renderer holds no Graphviz code and drives
everything over IPC. The same `core/` also ships as a headless **`graphvizjs` CLI**. The
project is based on
[MermaidJS Desktop Client](https://github.com/skydiver/mermaidjs-desktop-client).

The web editor runs Graphviz through SciEngJS in the browser.
After the first online load, the service worker can serve the editor offline.
The browser downloads files and stores sessions in local storage when available.
Recent files stay in memory until you close or reload the page.

## Key capabilities

The IPC channels and native file operations below apply to the desktop app.

| Area | Description |
|---|---|
| Live editing | CodeMirror 6 editor: DOT highlighting, autocomplete (keywords / attributes / value enums) + snippets, line wrapping, tab indent |
| Live preview | Debounced (300 ms) DOT→SVG render over the `render:svg` IPC, with stale-token cancellation |
| Inline linting | Graphviz syntax errors, structural checks and semantic diagnostics. Electron uses `render:validate`. The browser uses `checkDot` and the shared linters. |
| Layout engines | All Graphviz engines — `dot`, `neato`, `fdp`, `sfdp`, `circo`, `twopi`, `osage`, `patchwork` — selectable per tab |
| Multi-tab | Independent tabs; each holds its own file, dirty state, editor, and layout engine (`TabManager` / `TabState`); all editors share one zoom level |
| Session restore | Silent capture/restore of tabs, unsaved edits, and per-tab settings across launches (no crash-recovery prompt) |
| File workflow | New / open / save / save-as via native dialogs; recent-files menu; external-change detection (reload clean, prompt dirty) |
| Export | SVG, PNG (1× / 2×), and vector PDF (fit-to-page or Letter/A4, orientation) — `exportDiagram` orchestrator |
| Format | `formatDot` — reindent + `->`/`--` spacing normalization, literal-safe, idempotent (Shift+Alt+F, or `dot:format` IPC) |
| Graph statistics | `graphStats` — node/edge/subgraph/cluster counts, directed/strict, roots/leaves/isolated, self-loops, cycle detection, over `dot:stats` IPC or `graphvizjs stats` |
| Theme | System / Light / Dark color-scheme controller, applied early in bootstrap to avoid flash |
| Command palette | Fuzzy-search-and-run any command (Ctrl/Cmd+Shift+P) via subsequence `fuzzyScore` |
| Preferences | Preferences dialog (Cmd/Ctrl+,) — Appearance → Theme, built to grow |
| Headless core | `core/` (runs in Node.js) owns all Graphviz + pure DOT language work; consumed by the Electron main process **and** the CLI |
| CLI | `graphvizjs render` / `validate` / `format` / `stats` — the same `core/` headlessly, `validate --json` as a UI-troubleshooting **oracle** |
| Architecture guard | `bun run graph:check` fails the build on layer violations, runtime cycles, IPC-integrity gaps, and stale generated docs |

## Quick architecture overview

The diagram shows the desktop and CLI paths. See [browser data flow](DATAFLOW.md#web-editor) for the web build.

```
┌──────────────────────────────────────────────────────────────┐
│                   User (desktop app / terminal)             │
└───────────────┬───────────────────────────┬──────────────────┘
                │ GUI                        │ command line
┌───────────────┴────────────┐   ┌───────────┴──────────────────┐
│  Electron main process     │   │  cli/  (graphvizjs binary)   │
│  (electron/) — hosts core, │   │  args.ts + index.ts          │
│  registers IPC handlers    │   │  render / validate / format  │
└───────────────┬────────────┘   └───────────┬──────────────────┘
        IPC     │  window.graphviz            │ direct import
   (preload +   │                             │ (same process)
    contract)   ▼                             ▼
┌────────────────────────────┐   ┌──────────────────────────────┐
│  Renderer (src/)           │   │                              │
│  CodeMirror editor, tabs,  │   │                              │
│  preview, toolbar, menus,  │   │                              │
│  theme, palette — ZERO     │   │                              │
│  Graphviz; type-only ref   │   │                              │
│  to core/types             │   │                              │
└───────────────┬────────────┘   └───────────┬──────────────────┘
                └───────────────┬─────────────┘
                                ▼
┌──────────────────────────────────────────────────────────────┐
│  core/  (runs in Node.js) — the substance                  │
│  Graphviz:  render.ts (DOT→SVG + validateDot, @hpcc-js/wasm) │
│             export-png.ts (@resvg/resvg-js) · export-pdf.ts  │
│             (jsPDF + svg2pdf.js + jsdom) · export.ts · normalize-svg.ts │
│  Language:  scan-dot.ts · dot-vocab.ts · structure-lint.ts   │
│             format.ts · validate.ts (validateDiagram) · types.ts │
│  Analysis:  parse-graph.ts (GraphModel) · graph-stats.ts (graphStats) │
└──────────────────────────────────────────────────────────────┘
```

`bun run graph:check` enforces the **layer policy**:

- `core/` is a leaf. It imports no other application layer. PDF export uses jsdom inside Node.js.
- `cli/` and the Electron main process can import `core/`.
- The desktop renderer imports types from `core/types`. The web build can use the portable functions listed in `tools/dependency-graph/rules.ts`.

## Data model

GraphvizJS has no persistent database — its "data model" is the in-memory
document/tab state plus the render/export value types in `core/types.ts`.

### Tab (document) — `src/tabs/manager.ts`

```typescript
interface TabState {
  readonly id: string;        // 'tab-1', 'tab-2', …
  filePath: string | null;    // backing file, or null for untitled
  isDirty: boolean;           // unsaved changes
  lastCommittedDoc: string;   // last saved/opened baseline
  lastSavedAt: Date | null;
  editorView: EditorView | null;  // CodeMirror instance (only active tab visible)
  layoutEngine: LayoutEngine;     // per-tab Graphviz engine
}
```

### Core value types — `core/types.ts`

```typescript
type LayoutEngine = 'dot' | 'neato' | 'fdp' | 'sfdp' | 'circo' | 'twopi' | 'osage' | 'patchwork';
type ExportFormat = 'png' | 'pngx2' | 'svg' | 'pdf';

interface DotValidationError { message: string; line?: number; column?: number; }
interface DiagnosticFix { from: number; to: number; text: string; label: string; }
interface StructuralDiagnostic { from: number; to: number; severity: 'error' | 'warning'; message: string; code?: string; fix?: DiagnosticFix; }
interface DiagramDiagnostics { syntax: DotValidationError | null; structural: StructuralDiagnostic[]; }
interface DotVocabulary { keywords: string[]; attributes: string[]; attributeValues: Record<string, string[]>; colorAttributes: string[]; colors: string[]; }
interface PdfExportOptions { mode: 'fit' | 'standard'; pageSize: 'letter' | 'a4'; orientation: 'auto' | 'portrait' | 'landscape'; }
interface ExportResult { bytes: Uint8Array; ext: string; mime: string; }
```

## Size

Two tools count the code. Each tool has its own scope.

- The [application graph](DEPENDENCY_GRAPH.md) covers `src/`, `core/`, `cli/` and `electron/`. It checks layer boundaries, cycles and IPC channels.
- The [repository graph](repo-tools/dependency-graph.json) includes tests, scripts, tools and configuration. See the verification table for the totals.

Run `bun run tools:deps` to regenerate both graphs.

## Directory structure

```
core/            # Node rendering and shared DOT tools
├── render.ts        # DOT→SVG + validateDot (@hpcc-js/wasm singleton)
├── normalize-svg.ts # pure-string viewBox/padding rewrite (no DOM getBBox)
├── export-png.ts    # @resvg/resvg-js
├── export-pdf.ts    # jsPDF + svg2pdf.js in jsdom + node-canvas
├── export.ts        # exportDiagram orchestrator (format → bytes)
├── scan-dot.ts      # literal-aware span scanner
├── dot-vocab.ts     # DOT_KEYWORDS / DOT_ATTRIBUTES
├── structure-lint.ts# structuralDiagnostics
├── format.ts        # formatDot
├── validate.ts      # validateDiagram (syntax + structural — the oracle)
├── parse-graph.ts   # DOT source → structural GraphModel
├── graph-stats.ts   # MemoryJS index for Node
├── browser-graph-stats.ts # Map index for the browser
├── measure-graph.ts # shared statistics and cycle detection
├── page-geometry.ts # shared PDF page dimensions
└── types.ts         # shared value types for desktop and web

cli/             # the graphvizjs binary (compiled to dist-cli/)
├── args.ts          # parse render / validate / format / stats
└── index.ts         # command dispatch + offsetToLineCol

electron/        # Electron main process
├── main.ts          # window + IPC handler registration
├── preload.ts       # exposes window.graphviz (the GraphvizApi contract)
├── app-menu.ts      # native application menu
└── file-watcher.ts  # external-change watch

src/             # renderer (Vite) — setup functions wired by main.ts
├── platform/        # desktop IPC wrappers and browser adapters
├── editor/          # language, autocomplete, linting, search, theme, zoom
├── preview/         # debounced preview, MathTS zoom and browser layout
├── toolbar/         # one module per action (15)
├── tabs/            # TabManager + tab bar
├── session/  recent/  watch/       # session restore, recent files, watch reactions
├── menu/  theme/  palette/  preferences/  help/  stats/   # app shell (stats = Graph Statistics dialog)
├── workspace/  window/  utils/  examples/         # panes, editor zoom store, debounce, templates
└── main.ts          # bootstrap()

tools/dependency-graph/   # the architecture analyzer (bun run graph / graph:check)
tools/docs-check/         # freshness guard: hand-authored docs ↔ dependency graph
```

The autogenerated module breakdown lives in
[DEPENDENCY_GRAPH.md](./DEPENDENCY_GRAPH.md).

## Key design principles

1. **Shared core.** Electron and the CLI call the same Node functions. The web editor reuses the portable modules.
2. **Desktop isolation.** The desktop Vite build rejects browser adapters and core modules in the renderer bundle.
3. **CLI diagnostics.** Use the CLI to reproduce desktop render, validation and formatting problems outside Electron.
4. **Core → CLI → IPC → UI.** New capability lands in `core/`. A CLI command with `--json` exposes the capability. Headless tests cover the capability. A new IPC channel then surfaces the capability in the UI.
5. **Guarded architecture.** `bun run graph:check` fails the build on layer breaks, runtime cycles, IPC-integrity gaps, and stale generated docs. A docs freshness guard keeps these hand-authored docs in sync.
6. **Callback wiring, no global bus.** Each `src/` subdirectory exports setup functions. These functions receive DOM elements and callbacks from `main.ts`. There is no shared global state and no event bus.

## Performance characteristics

- **Debounced render/lint**: preview at `RENDER_DELAY = 300 ms`, linting at 500 ms, each independently; stale-token checks cancel superseded renders.
- **WASM singleton**: `@hpcc-js/wasm` Graphviz is loaded once and reused (`initGraphviz`); warmed eagerly in the main process on app ready.
- **Lazy native loads**: `@resvg/resvg-js` (PNG) and jsPDF/svg2pdf.js + jsdom (PDF) load on first use of that export format.
- **Pure-string SVG normalization**: `normalize-svg.ts` rewrites viewBox/padding without a DOM `getBBox`, so it runs headlessly in the CLI.

## Getting started

```bash
bun install --frozen-lockfile
bun run build:site   # project page, API reference and offline editor
bun run dev          # frontend-only dev server (http://localhost:5173)
bun run package      # build the Windows NSIS installer
bun run build:cli    # compile the graphvizjs CLI to dist-cli/
```

```bash
# CLI
graphvizjs render diagram.dot -o diagram.svg
graphvizjs validate diagram.dot --json
graphvizjs format diagram.dot -o pretty.dot
graphvizjs stats diagram.dot --json
```

## Related documentation

- [Repository graph](repo-tools/dependency-graph.json) — TypeScript and JavaScript files, including tests and tools
- [Application dependencies](repo-tools/DEPENDENCY_GRAPH.md) — detailed module relationships
- [Test imports](TEST_COVERAGE.md) — direct imports by test file, independent of runtime coverage
- [Dependency layers](dependency-layers.json) — repository dependencies and cycles
- [Package exports](package-export-surfaces.json) — entry points that the scanner can resolve
- [ARCHITECTURE.md](./ARCHITECTURE.md) — in-depth technical architecture
- [COMPONENTS.md](./COMPONENTS.md) — module-by-module breakdown
- [DATAFLOW.md](./DATAFLOW.md) — render / validate / export / IPC flows
- [API.md](./API.md) — CLI, IPC contract, and core public API
- [DEPENDENCY_GRAPH.md](./DEPENDENCY_GRAPH.md) — autogenerated dependency analysis
- [FILE_INVENTORY.md](./FILE_INVENTORY.md) — every source file with its disposition (generated by `repo-tools map`)
- [unused-analysis.md](./unused-analysis.md) — the files that no entry file reaches and the exports that nothing uses (generated by `repo-tools map`)
- [duplicate-symbols.md](./duplicate-symbols.md) — the names that two files define (generated by `repo-tools map`)
- Project guide: [CLAUDE.md](../../.claude/CLAUDE.md) · release history: [CHANGELOG.md](../../CHANGELOG.md)

## Verification

Generated by `repo-tools map`.
Regenerate: `bun run tools:deps` · Check: `repo-tools check . --docs=docs/architecture`

The values cover every source file of the repository. The counts of `tools/dependency-graph` in the text cover `src/`, `core/`, `cli/` and `electron/` only. Run `bun run tools:deps` to refresh both sets of reports.
The application graph keeps its IPC and layer checks. The [repository graph](repo-tools/dependency-graph.json) supplies the counts below.

| Claim | Value | Source |
|---|---|---|
| totalSourceFiles | 190 | repo-tools map: dependency-graph.json |
| totalLinesOfCode | 20488 | repo-tools map: dependency-graph.json |
| totalModules | 4 | repo-tools map: dependency-graph.json |
| totalExports | 289 | repo-tools map: dependency-graph.json |
| runtimeCircularDeps | 0 | repo-tools map: dependency-graph.json |
