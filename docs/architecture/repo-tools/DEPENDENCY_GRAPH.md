<!-- repo-map:no-verification -->
<!-- GENERATED FILE -- do not edit by hand.
     Regenerate with `repo-tools map`. -->

# graphvizjs-desktop-client - Dependency Graph

**Version**: 2.9.0

This document provides a comprehensive dependency graph of all files, components, imports, functions, and variables in the codebase.

---

## Table of Contents

1. [Overview](#overview)
2. [Cli Dependencies](#cli-dependencies)
3. [Core Dependencies](#core-dependencies)
4. [Electron Dependencies](#electron-dependencies)
5. [Autosave Dependencies](#autosave-dependencies)
6. [Editor Dependencies](#editor-dependencies)
7. [Help Dependencies](#help-dependencies)
8. [Root Dependencies](#root-dependencies)
9. [Menu Dependencies](#menu-dependencies)
10. [Palette Dependencies](#palette-dependencies)
11. [Platform Dependencies](#platform-dependencies)
12. [Preferences Dependencies](#preferences-dependencies)
13. [Preview Dependencies](#preview-dependencies)
14. [Recent Dependencies](#recent-dependencies)
15. [Session Dependencies](#session-dependencies)
16. [Stats Dependencies](#stats-dependencies)
17. [Tabs Dependencies](#tabs-dependencies)
18. [Theme Dependencies](#theme-dependencies)
19. [Toolbar Dependencies](#toolbar-dependencies)
20. [Utils Dependencies](#utils-dependencies)
21. [Watch Dependencies](#watch-dependencies)
22. [Window Dependencies](#window-dependencies)
23. [Workspace Dependencies](#workspace-dependencies)
24. [Web Dependencies](#web-dependencies)
25. [Dependency Matrix](#dependency-matrix)
26. [Circular Dependency Analysis](#circular-dependency-analysis)
27. [Visual Dependency Graph](#visual-dependency-graph)
28. [Summary Statistics](#summary-statistics)

---

<a id="overview"></a>
## Overview

The codebase is organized into the following modules:

- **cli**: 2 files
- **core**: 21 files
- **electron**: 4 files
- **autosave**: 1 file
- **editor**: 6 files
- **help**: 1 file
- **root**: 2 files
- **menu**: 2 files
- **palette**: 1 file
- **platform**: 5 files
- **preferences**: 1 file
- **preview**: 3 files
- **recent**: 1 file
- **session**: 1 file
- **stats**: 1 file
- **tabs**: 2 files
- **theme**: 1 file
- **toolbar**: 15 files
- **utils**: 1 file
- **watch**: 2 files
- **window**: 1 file
- **workspace**: 1 file
- **web**: 1 file

---

<a id="cli-dependencies"></a>

## Cli Dependencies

### `cli/args.ts` - Parse `graphvizjs` CLI arguments. Pure function, no I/O: returns either a

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `path` | `extname` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core/types.js` | `ExportFormat, LayoutEngine, PdfExportOptions, PdfOrientation` | Import (type-only) |

**Exports:**
- Interfaces: `ParsedArgs`, `ParseError`
- Functions: `parseArgs`

---

### `cli/index.ts` - Read this package's version from the nearest ancestor package.json. Walking up

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `fs/promises` | `readFile, writeFile` |
| `path` | `dirname, join` |
| `url` | `fileURLToPath, pathToFileURL` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core/apply-fixes.js` | `applyFixes` | Import |
| `../core/export.js` | `exportDiagram` | Import |
| `../core/format.js` | `formatDot` | Import |
| `../core/graph-stats.js` | `graphStats` | Import |
| `../core/types.js` | `ExportFormat, GraphStats` | Import (type-only) |
| `../core/validate.js` | `validateDiagram` | Import |
| `./args.js` | `parseArgs` | Import |

**Exports:**
- Functions: `offsetToLineCol`, `formatStats`, `main`

---

<a id="core-dependencies"></a>

## Core Dependencies

### `core/apply-fixes.ts` - Applies the quick fixes attached to structural diagnostics to `source`.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `DiagnosticFix, StructuralDiagnostic` | Import (type-only) |

**Exports:**
- Functions: `applyFixes`

---

### `core/browser-graph-stats.ts` - browser-graph-stats module

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./measure-graph.js` | `measureGraph` | Import |
| `./parse-graph.js` | `parseGraph` | Import |
| `./types.js` | `GraphEdge, GraphStats` | Import (type-only) |

**Exports:**
- Constants: `graphStats`

---

### `core/dot-catalog.ts` - The kind of value that a DOT attribute accepts.

**Exports:**
- Interfaces: `DotAttributeSpec`
- Types: `AttrContext`, `AttrType`
- Functions: `findAttribute`
- Constants: `DOT_ATTRIBUTE_CATALOG`

---

### `core/dot-colors.ts` - The attribute names that take a color value. The color check and the vocabulary IPC both

**Exports:**
- Functions: `isColorAttribute`
- Constants: `DOT_COLORS`, `DOT_COLOR_ATTRIBUTES`

---

### `core/dot-vocab.ts` - The DOT attribute names. The structural lint checks names against this list, and the

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./dot-catalog.js` | `DOT_ATTRIBUTE_CATALOG` | Import |
| `./dot-colors.js` | `DOT_COLOR_ATTRIBUTES, DOT_COLORS` | Import |
| `./types.js` | `DotVocabulary` | Import (type-only) |

**Exports:**
- Functions: `buildDotVocabulary`
- Constants: `DOT_KEYWORDS`, `DOT_ATTRIBUTES`

---

### `core/edit-distance.ts` - edit-distance module

**Exports:**
- Functions: `editDistance`, `nearest`

---

### `core/export-pdf.ts` - Headless VECTOR PDF export via jsPDF + svg2pdf.js.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./page-geometry.js` | `computePageGeometry` | Import |
| `./types.js` | `PdfExportOptions` | Import (type-only) |
| `./page-geometry.js` | `computePageGeometry, PageGeometry` | Re-export |

**Exports:**
- Functions: `svgToPdfBytes`
- Re-exports: `computePageGeometry`, `PageGeometry`

---

### `core/export-png.ts` - Headless PNG export via @resvg/resvg-js.

**Exports:**
- Functions: `toPngBytes`

---

### `core/export.ts` - Render DOT source and convert the result to one export format.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./export-pdf.js` | `svgToPdfBytes` | Import |
| `./export-png.js` | `toPngBytes` | Import |
| `./normalize-svg.js` | `normalizeSvg` | Import |
| `./render.js` | `renderDotToSvg` | Import |
| `./types.js` | `ExportFormat, ExportResult, LayoutEngine, PdfExportOptions` | Import (type-only) |

**Exports:**
- Functions: `exportDiagram`

---

### `core/format.ts` - Options for formatDot, with an indent that defaults to two spaces.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./scan-dot.js` | `Span` | Import (type-only) |
| `./scan-dot.js` | `checkBalance, scanDot` | Import |

**Exports:**
- Interfaces: `FormatOptions`
- Functions: `formatDot`

---

### `core/graph-stats.ts` - Measure a parsed graph and return its counts and flags.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@danielsimonjr/memoryjs/utils` | `RelationIndex` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./measure-graph.js` | `measureGraph` | Import |
| `./parse-graph.js` | `parseGraph` | Import |
| `./types.js` | `GraphModel, GraphStats` | Import (type-only) |

**Exports:**
- Functions: `computeStats`, `graphStats`

---

### `core/measure-graph.ts` - Compute graph statistics using a relation index populated from the same model.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `GraphEdge, GraphModel, GraphStats` | Import (type-only) |

**Exports:**
- Interfaces: `EdgeIndex`
- Functions: `measureGraph`

---

### `core/normalize-svg.ts` - Pure string-based SVG normalization.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@danielsimonjr/fourjs-math` | `Vector2` |

**Exports:**
- Interfaces: `NormalizedSvg`
- Functions: `normalizeSvg`

---

### `core/page-geometry.ts` - The page size, orientation, and diagram rectangle for a PDF page, in points.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `PdfExportOptions` | Import (type-only) |

**Exports:**
- Interfaces: `PageGeometry`
- Functions: `computePageGeometry`

---

### `core/parse-graph.ts` - The kinds of token that tokenizeDot returns.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./scan-dot.js` | `scanDot` | Import |
| `./types.js` | `GraphEdge, GraphModel, GraphSubgraph` | Import (type-only) |

**Exports:**
- Interfaces: `Tok`
- Types: `TokKind`
- Functions: `tokenizeDot`, `parseGraph`

---

### `core/render.ts` - Graphviz WASM Renderer Utility

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@hpcc-js/wasm` | `Graphviz` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `DotValidationError, LayoutEngine` | Import (type-only) |

**Exports:**
- Functions: `initGraphviz`, `renderDotToSvg`, `isGraphvizReady`, `validateDot`

---

### `core/scan-dot.ts` - The kinds of source region that scanDot reports.

**Exports:**
- Interfaces: `Span`, `BalanceResult`
- Types: `SpanKind`
- Functions: `scanDot`, `checkBalance`

---

### `core/semantic-lint.ts` - `arrowhead`/`arrowtail` values are composable in real Graphviz: an optional `o` (open)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./dot-catalog.js` | `AttrContext` | Import (type-only) |
| `./dot-catalog.js` | `findAttribute` | Import |
| `./dot-colors.js` | `DOT_COLORS, isColorAttribute` | Import |
| `./edit-distance.js` | `nearest` | Import |
| `./scan-dot.js` | `Span` | Import (type-only) |
| `./scan-dot.js` | `scanDot` | Import |
| `./types.js` | `StructuralDiagnostic` | Import (type-only) |
| `./types.js` | `StructuralDiagnostic` | Re-export (type-only) |

**Exports:**
- Functions: `semanticDiagnostics`
- Re-exports: `StructuralDiagnostic`

---

### `core/structure-lint.ts` - Tokenize an attribute-list body into entries. Each entry is a `name`

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./dot-vocab.js` | `DOT_ATTRIBUTES` | Import |
| `./scan-dot.js` | `checkBalance, scanDot` | Import |
| `./types.js` | `StructuralDiagnostic` | Import (type-only) |
| `./types.js` | `StructuralDiagnostic` | Re-export (type-only) |

**Exports:**
- Functions: `structuralDiagnostics`
- Re-exports: `StructuralDiagnostic`

---

### `core/types.ts` - Available Graphviz layout engines

**Exports:**
- Interfaces:

  ```text
  DotValidationError, PdfExportOptions, ExportResult, DotVocabulary, DiagnosticFix,
  StructuralDiagnostic, DiagramDiagnostics, GraphEdge, GraphSubgraph, GraphModel, GraphStats
  ```

- Types: `LayoutEngine`, `ExportFormat`, `PdfPageMode`, `PdfPageSize`, `PdfOrientation`

---

### `core/validate.ts` - The single source of truth for "what's wrong with this DOT", consumed by both

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./render.js` | `validateDot` | Import |
| `./semantic-lint.js` | `semanticDiagnostics` | Import |
| `./structure-lint.js` | `structuralDiagnostics` | Import |
| `./types.js` | `DiagramDiagnostics, LayoutEngine` | Import (type-only) |
| `./types.js` | `DiagramDiagnostics` | Re-export (type-only) |

**Exports:**
- Functions: `validateDiagram`
- Re-exports: `DiagramDiagnostics`

---

<a id="electron-dependencies"></a>

## Electron Dependencies

### `electron/app-menu.ts` - app-menu module

**External Dependencies:**
| Package | Import |
|---------|--------|
| `electron` | `app, BrowserWindow, dialog, Menu, shell` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../src/menu/menu-template` | `buildMenuTemplate, MenuActionId` | Import |
| `../src/theme/color-scheme` | `ColorScheme` | Import (type-only) |

**Exports:**
- Functions: `rebuildAppMenu`, `setupAppMenu`, `setMenuRecentFiles`, `setMenuTheme`

---

### `electron/file-watcher.ts` - file-watcher module

**External Dependencies:**
| Package | Import |
|---------|--------|
| `electron` | `BrowserWindow, ipcMain` |

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `fs` | `FSWatcher, watch` |
| `path` | `default` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../src/watch/watch-plan` | `dirDiff, groupByDir` | Import |

**Exports:**
- Functions: `setupFileWatcher`

---

### `electron/main.ts` - Test seam: isolate persisted state to a temp dir under Playwright so session

**External Dependencies:**
| Package | Import |
|---------|--------|
| `electron` | `app, BrowserWindow, dialog, ipcMain, screen, shell` |
| `electron-store` | `default` |

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `fs` | `existsSync` |
| `fs/promises` | `readFile, writeFile` |
| `path` | `default` |
| `url` | `fileURLToPath` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core/dot-vocab` | `buildDotVocabulary` | Import |
| `../core/export` | `exportDiagram` | Import |
| `../core/format` | `formatDot` | Import |
| `../core/graph-stats` | `graphStats` | Import |
| `../core/render` | `initGraphviz, renderDotToSvg` | Import |
| `../core/types` | `ExportFormat, LayoutEngine, PdfExportOptions` | Import (type-only) |
| `../core/validate` | `validateDiagram` | Import |
| `../src/platform/contract` | `ConfirmOptions, DiagramFilter` | Import (type-only) |
| `./app-menu` | `setMenuRecentFiles, setMenuTheme, setupAppMenu` | Import |
| `./file-watcher` | `setupFileWatcher` | Import |

---

### `electron/preload.ts` - preload module

**External Dependencies:**
| Package | Import |
|---------|--------|
| `electron` | `contextBridge, IpcRendererEvent, ipcRenderer` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../src/platform/contract` | `ConfirmOptions, DiagramFilter, GraphvizApi` | Import (type-only) |

---

<a id="autosave-dependencies"></a>

## Autosave Dependencies

### `src/autosave/constants.ts` - Store key for the legacy multi-tab draft data. Superseded by the `session`

**Exports:**
- Constants: `TAB_DRAFTS_KEY`, `AUTOSAVE_INTERVAL`

---

<a id="editor-dependencies"></a>

## Editor Dependencies

### `src/editor/autocomplete.ts` - Build the DOT completion source over a given vocabulary — keywords, attribute

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/autocomplete` | `autocompletion, Completion, CompletionContext, CompletionResult, snippetCompletion` |
| `@codemirror/state` | `Extension` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `DotVocabulary` | Import (type-only) |

**Exports:**
- Functions: `makeDotCompletionSource`, `createDotAutocomplete`

---

### `src/editor/language.ts` - Create a CodeMirror stream language that highlights DOT source.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/language` | `StringStream` |
| `@codemirror/language` | `StreamLanguage` |
| `@codemirror/state` | `Extension` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `DotVocabulary` | Import (type-only) |

**Exports:**
- Functions: `createDotLanguage`

---

### `src/editor/linting.ts` - DOT Syntax Linting for CodeMirror

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/lint` | `Diagnostic, LintSource` |
| `@codemirror/lint` | `lintGutter, linter` |
| `@codemirror/state` | `Extension` |
| `@codemirror/view` | `EditorView` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `DiagramDiagnostics, LayoutEngine` | Import (type-only) |

**Exports:**
- Interfaces: `DotLinterOptions`
- Functions: `createDotLinter`
- Constants: `lintGutter`

---

### `src/editor/search.ts` - search module

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/search` | `search` |
| `@codemirror/state` | `Extension` |

**Exports:**
- Functions: `createSearch`

---

### `src/editor/theme.ts` - Create the CodeMirror theme for the editor frame, the text font, and the gutters.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/state` | `Extension` |
| `codemirror` | `EditorView` |

**Exports:**
- Functions: `createEditorTheme`

---

### `src/editor/zoom.ts` - The zoom actions and the current level, shared by every editor that is attached.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/state` | `Compartment` |
| `@codemirror/view` | `EditorView, keymap` |

**Exports:**
- Interfaces: `EditorZoomController`
- Functions: `createEditorZoomExtension`, `createEditorZoomController`, `createEditorZoomKeymap`

---

<a id="help-dependencies"></a>

## Help Dependencies

### `src/help/dialog.ts` - Attach the help dialog to a button and to the F1 key.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `appInfo, openExternal` | Import |

**Exports:**
- Functions: `setupHelpDialog`

---

<a id="root-dependencies"></a>

## Root Dependencies

### `src/main.ts` - main module

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/commands` | `indentWithTab, redo, undo` |
| `@codemirror/state` | `Compartment, EditorState, StateEffect` |
| `@codemirror/view` | `keymap` |
| `codemirror` | `basicSetup, EditorView` |
| `remixicon/fonts/remixicon.css` | `` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core/types` | `LayoutEngine` | Import (type-only) |
| `./autosave/constants` | `AUTOSAVE_INTERVAL, TAB_DRAFTS_KEY` | Import |
| `./editor/autocomplete` | `createDotAutocomplete` | Import |
| `./editor/language` | `createDotLanguage` | Import |
| `./editor/linting` | `createDotLinter, lintGutter` | Import |
| `./editor/search` | `createSearch` | Import |
| `./editor/theme` | `createEditorTheme` | Import |
| `./editor/zoom` | `createEditorZoomController, createEditorZoomExtension, createEditorZoomKeymap` | Import |
| `./help/dialog` | `setupHelpDialog` | Import |
| `./menu/commands` | `MenuCommandHandlers, setupMenuCommands` | Import |
| `./menu/menu-template` | `LAYOUT_ENGINES` | Import |
| `./palette/command-palette` | `Command, CommandPalette, createCommandPalette` | Import |
| `./platform` | `confirm, dotVocabulary, graphStats, store, readTextFile, renderSvg, setMenuRecent, setMenuTheme, validateDiagram` | Import |
| `./preferences/preferences-dialog` | `createPreferencesDialog` | Import |
| `./preview/render` | `createPreview` | Import |
| `./preview/zoom` | `createZoomController, setupWheelZoom, setupZoomControls, updateLevelDisplay` | Import |
| `./recent/recent-files` | `addRecent, loadRecent, removeRecent, saveRecent` | Import |
| `./session/session` | `captureSession, loadSession, persistSession, SessionData` | Import |
| `./stats/stats-dialog` | `createStatsDialog` | Import |
| `./tabs/manager` | `TabState` | Import (type-only) |
| `./tabs/manager` | `MAX_TABS, TabManager` | Import |
| `./tabs/tab-bar` | `renderTabBar, setupTabBar` | Import |
| `./theme/color-scheme` | `COLOR_SCHEMES, ColorScheme, ColorSchemeController, createColorSchemeController, loadColorScheme, saveColorScheme` | Import |
| `./toolbar/actions` | `setupToolbarActions` | Import |
| `./toolbar/format` | `makeFormatKeymap` | Import |
| `./toolbar/layout-engine` | `setupLayoutEngine` | Import |
| `./toolbar/shortcuts` | `setupToolbarShortcuts` | Import |
| `./toolbar/theme-button` | `setupThemeButton` | Import |
| `./watch/file-watch` | `setupFileWatch` | Import |
| `./window/state` | `loadEditorZoom, saveEditorZoom` | Import |
| `./workspace/resize` | `initHorizontalResize` | Import |
| `./platform/browser` | `*` | Import |

---

### `src/vite-env.d.ts` - / <reference types="vite/client" />

---

<a id="menu-dependencies"></a>

## Menu Dependencies

### `src/menu/commands.ts` - commands module

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `onMenuAction` | Import |
| `./menu-template` | `MenuActionId` | Import (type-only) |

**Exports:**
- Interfaces: `MenuCommandHandlers`
- Functions: `dispatchMenuAction`, `setupMenuCommands`

---

### `src/menu/menu-template.ts` - Build the template of the native application menu.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `electron` | `MenuItemConstructorOptions` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../theme/color-scheme` | `ColorScheme` | Import (type-only) |

**Exports:**
- Interfaces: `MenuBuildOptions`
- Types: `MenuActionId`
- Functions: `buildMenuTemplate`
- Constants: `LAYOUT_ENGINES`

---

<a id="palette-dependencies"></a>

## Palette Dependencies

### `src/palette/command-palette.ts` - Subsequence fuzzy score: every query char must appear in `text` in order

**Exports:**
- Interfaces: `Command`, `CommandPalette`
- Functions: `fuzzyScore`, `filterCommands`, `createCommandPalette`

---

<a id="platform-dependencies"></a>

## Platform Dependencies

### `src/platform/browser-export.ts` - browser-export module

**External Dependencies:**
| Package | Import |
|---------|--------|
| `dompurify` | `default` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/normalize-svg` | `normalizeSvg` | Import |
| `../../core/page-geometry` | `computePageGeometry` | Import |
| `../preview/layout` | `renderSvg` | Import |
| `./contract` | `GraphvizApi` | Import (type-only) |

**Exports:**
- Constants: `renderSvg`, `exportRender`

---

### `src/platform/browser.ts` - browser module

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/browser-graph-stats` | `graphStats` | Import |
| `../../core/dot-vocab` | `buildDotVocabulary` | Import |
| `../../core/format` | `formatDot` | Import |
| `../preview/layout` | `validateDiagram` | Import |
| `../recent/recent-files` | `MAX_RECENT, RECENT_FILES_KEY` | Import |
| `./browser-export` | `exportRender, renderSvg` | Import |
| `./contract` | `GraphvizApi` | Import (type-only) |

**Exports:**
- Functions: `createBrowserApi`

---

### `src/platform/contract.ts` - A file type filter for a native open or save dialog.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `DiagramDiagnostics, DotVocabulary, ExportFormat, GraphStats, LayoutEngine, PdfExportOptions` | Import (type-only) |

**Exports:**
- Interfaces: `DiagramFilter`, `OpenedFile`, `ConfirmOptions`, `GraphvizApi`

---

### `src/platform/global.d.ts` - global.d module

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./contract` | `GraphvizApi` | Import (type-only) |

---

### `src/platform/index.ts` - Show a native open dialog and read the file that the user selects.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `DiagramDiagnostics, DotVocabulary, ExportFormat, GraphStats, LayoutEngine, PdfExportOptions` | Import (type-only) |
| `./contract` | `ConfirmOptions, DiagramFilter, OpenedFile` | Import (type-only) |
| `./contract` | `ConfirmOptions, DiagramFilter, OpenedFile` | Re-export (type-only) |

**Exports:**
- Types: `PlatformStore`
- Functions:

  ```text
  openTextFile, pickSavePath, readTextFile, writeTextFile, writeBinaryFile, confirm, openExternal,
  appInfo, setWatchedPaths, onFileChanged, onMenuAction, setMenuRecent, setMenuTheme, renderSvg,
  validateDiagram, formatDot, dotVocabulary, graphStats, exportRender
  ```

- Constants: `store`
- Re-exports: `ConfirmOptions`, `DiagramFilter`, `OpenedFile`

---

<a id="preferences-dependencies"></a>

## Preferences Dependencies

### `src/preferences/preferences-dialog.ts` - A small Preferences dialog. Today it hosts a single Appearance ▸ Theme

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../theme/color-scheme` | `ColorScheme` | Import (type-only) |

**Exports:**
- Interfaces: `PreferencesDialogOptions`, `PreferencesDialog`
- Functions: `createPreferencesDialog`

---

<a id="preview-dependencies"></a>

## Preview Dependencies

### `src/preview/layout.ts` - layout module

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@danielsimonjr/sciengjs/graph` | `checkDot, dotToSvg, LayoutEngine` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/semantic-lint` | `semanticDiagnostics` | Import |
| `../../core/structure-lint` | `structuralDiagnostics` | Import |
| `../../core/types` | `DiagramDiagnostics, LayoutEngine` | Import (type-only) |

**Exports:**
- Functions: `renderSvg`, `validateDiagram`

---

### `src/preview/render.ts` - A function that schedules a preview render of DOT source.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `LayoutEngine` | Import (type-only) |
| `../utils/debounce` | `debounce` | Import |

**Exports:**
- Interfaces: `PreviewStatusCallbacks`, `PreviewOptions`
- Types: `PreviewScheduler`
- Functions: `createPreview`

---

### `src/preview/zoom.ts` - The zoom actions and the current level for the preview SVG.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@danielsimonjr/mathts-core` | `BigNumber` |

**Exports:**
- Interfaces: `ZoomController`
- Functions: `createZoomController`, `setupZoomControls`, `setupWheelZoom`, `updateLevelDisplay`

---

<a id="recent-dependencies"></a>

## Recent Dependencies

### `src/recent/recent-files.ts` - recent-files module

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `PlatformStore` | Import (type-only) |

**Exports:**
- Functions: `addRecent`, `removeRecent`, `loadRecent`, `saveRecent`
- Constants: `RECENT_FILES_KEY`, `MAX_RECENT`

---

<a id="session-dependencies"></a>

## Session Dependencies

### `src/session/session.ts` - src/session/session.ts

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `LayoutEngine` | Import (type-only) |
| `../autosave/constants` | `TAB_DRAFTS_KEY` | Import |
| `../platform` | `PlatformStore` | Import (type-only) |

**Exports:**
- Interfaces: `SessionTab`, `SessionData`
- Types: `CapturableTab`
- Functions: `captureSession`, `deserializeSession`, `migrateLegacyDrafts`, `loadSession`, `persistSession`
- Constants: `SESSION_KEY`

---

<a id="stats-dependencies"></a>

## Stats Dependencies

### `src/stats/stats-dialog.ts` - Create a dialog that shows the statistics of a diagram.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `GraphStats` | Import (type-only) |

**Exports:**
- Interfaces: `StatsDialogOptions`, `StatsDialog`
- Functions: `createStatsDialog`

---

<a id="tabs-dependencies"></a>

## Tabs Dependencies

### `src/tabs/manager.ts` - Manages multiple document tabs.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `codemirror` | `EditorView` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `LayoutEngine` | Import (type-only) |

**Exports:**
- Classes: `TabManager`
- Interfaces: `TabState`, `CreateTabOptions`
- Constants: `MAX_TABS`

---

### `src/tabs/tab-bar.ts` - Extract a display name from a file path, or return 'Untitled'.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./manager` | `TabState` | Import (type-only) |

**Exports:**
- Interfaces: `TabBarCallbacks`, `TabBarOptions`
- Functions: `renderTabBar`, `setupTabBar`

---

<a id="theme-dependencies"></a>

## Theme Dependencies

### `src/theme/color-scheme.ts` - Owns the live color scheme: applies it to the body, re-applies on OS changes

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `store` | Import |

**Exports:**
- Interfaces: `ColorSchemeController`, `ColorSchemeDeps`
- Types: `ColorScheme`
- Functions: `resolveDark`, `nextScheme`, `applyScheme`, `loadColorScheme`, `saveColorScheme`, `createColorSchemeController`
- Constants: `COLOR_SCHEMES`, `COLOR_SCHEME_KEY`

---

<a id="toolbar-dependencies"></a>

## Toolbar Dependencies

### `src/toolbar/actions.ts` - Describes the toolbar elements and callbacks that setupToolbarActions uses.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `codemirror` | `EditorView` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `LayoutEngine` | Import (type-only) |
| `./examples-menu` | `ExampleItem, setupExamplesMenu` | Import |
| `./export-diagram` | `createExportHandler` | Import |
| `./export-menu` | `setupExportMenu` | Import |
| `./find` | `setupFind` | Import |
| `./format` | `setupFormat` | Import |
| `./new-diagram` | `setupNewDiagramAction` | Import |
| `./open-diagram` | `setupOpenDiagramAction` | Import |
| `./recent-menu` | `setupRecentMenu` | Import |
| `./save-as` | `setupSaveAsAction` | Import |
| `./save-diagram` | `setupSaveDiagramAction` | Import |

**Exports:**
- Interfaces: `ToolbarActionsOptions`
- Functions: `setupToolbarActions`

---

### `src/toolbar/examples-menu.ts` - Describes one example diagram that the examples menu lists.

**Exports:**
- Interfaces: `ExampleItem`, `ExamplesMenuOptions`
- Functions: `setupExamplesMenu`

---

### `src/toolbar/export-diagram.ts` - Create a function that exports the diagram in a given format.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `codemirror` | `EditorView` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `LayoutEngine` | Import (type-only) |
| `../platform` | `exportRender, pickSavePath, writeBinaryFile` | Import |
| `./export-menu` | `ExportFormat` | Import (type-only) |
| `./pdf-options-dialog` | `openPdfOptionsDialog` | Import |

**Exports:**
- Functions: `createExportHandler`

---

### `src/toolbar/export-menu.ts` - Describes the button, the menu and the selection callback that setupExportMenu uses.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `ExportFormat` | Re-export (type-only) |
| `../../core/types` | `ExportFormat` | Import (type-only) |

**Exports:**
- Interfaces: `ExportMenuOptions`
- Functions: `setupExportMenu`
- Re-exports: `ExportFormat`

---

### `src/toolbar/find.ts` - Describes the button and the getEditor function that setupFind uses.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/search` | `openSearchPanel` |
| `codemirror` | `EditorView` |

**Exports:**
- Interfaces: `FindActionOptions`
- Functions: `setupFind`

---

### `src/toolbar/format.ts` - Describes the button, the getEditor function and the format callback that setupFormat uses.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@codemirror/view` | `KeyBinding` |
| `codemirror` | `EditorView` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `formatDot` | Import |

**Exports:**
- Interfaces: `FormatActionOptions`
- Functions: `formatView`, `setupFormat`, `makeFormatKeymap`

---

### `src/toolbar/layout-engine.ts` - Layout Engine Selector

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `LayoutEngine` | Import (type-only) |

**Exports:**
- Functions: `setupLayoutEngine`, `resetLayoutEngineCache`

---

### `src/toolbar/new-diagram.ts` - Call the onNew callback when the new button is clicked.

**Exports:**
- Functions: `setupNewDiagramAction`

---

### `src/toolbar/open-diagram.ts` - Open a DOT file when the open button is clicked.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `openTextFile` | Import |

**Exports:**
- Functions: `setupOpenDiagramAction`

---

### `src/toolbar/pdf-options-dialog.ts` - Open a modal dialog to choose PDF page options. Resolves the chosen options

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../core/types` | `PdfExportOptions` | Import (type-only) |

**Exports:**
- Functions: `openPdfOptionsDialog`

---

### `src/toolbar/recent-menu.ts` - Describes the button, menu, getRecent function and pick callback of setupRecentMenu.

**Exports:**
- Interfaces: `RecentMenuOptions`
- Functions: `setupRecentMenu`

---

### `src/toolbar/save-as.ts` - Describes the getEditor and getPath functions and the callbacks for a save-as action.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `codemirror` | `EditorView` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `pickSavePath, writeTextFile` | Import |

**Exports:**
- Interfaces: `SaveAsOptions`
- Functions: `performSaveAs`, `setupSaveAsAction`

---

### `src/toolbar/save-diagram.ts` - Save the document to its file path when the save button is clicked.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `codemirror` | `EditorView` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `pickSavePath, writeTextFile` | Import |

**Exports:**
- Functions: `setupSaveDiagramAction`

---

### `src/toolbar/shortcuts.ts` - Describes the buttons and tab callbacks that setupToolbarShortcuts uses.

**Exports:**
- Interfaces: `ToolbarShortcutsOptions`
- Functions: `setupToolbarShortcuts`

---

### `src/toolbar/theme-button.ts` - Describes the theme button and the callback that setupThemeButton uses.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../theme/color-scheme` | `ColorScheme` | Import (type-only) |

**Exports:**
- Interfaces: `ThemeButtonOptions`
- Functions: `setupThemeButton`

---

<a id="utils-dependencies"></a>

## Utils Dependencies

### `src/utils/debounce.ts` - Return a function that calls fn after calls stop for wait milliseconds.

**Exports:**
- Functions: `debounce`

---

<a id="watch-dependencies"></a>

## Watch Dependencies

### `src/watch/file-watch.ts` - Describes the getOpenPaths function and the callback for external file changes.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `onFileChanged, setWatchedPaths` | Import |

**Exports:**
- Interfaces: `FileWatchOptions`
- Functions: `setupFileWatch`

---

### `src/watch/watch-plan.ts` - Pure helpers for the main-process file watcher. No Electron/fs imports so the

**Exports:**
- Functions: `groupByDir`, `dirDiff`

---

<a id="window-dependencies"></a>

## Window Dependencies

### `src/window/state.ts` - Read the saved editor zoom level from the store.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../platform` | `store` | Import |

**Exports:**
- Functions: `loadEditorZoom`, `saveEditorZoom`

---

<a id="workspace-dependencies"></a>

## Workspace Dependencies

### `src/workspace/resize.ts` - Set up a draggable divider between the editor and preview panes when all elements exist.

**Exports:**
- Functions: `initHorizontalResize`

---

<a id="web-dependencies"></a>

## Web Dependencies

### `web/register.js` - register.js module

---

<a id="dependency-matrix"></a>
## Dependency Matrix

### File Import/Export Matrix

| File | Imports From | Exports To |
|------|--------------|------------|
| `core/types` | 0 files | 32 files |
| `src/main` | 31 files | 0 files |
| `src/platform/index` | 2 files | 13 files |
| `src/toolbar/actions` | 11 files | 1 file |
| `electron/main` | 10 files | 0 files |
| `src/platform/browser` | 7 files | 1 file |
| `cli/index` | 7 files | 0 files |
| `core/export` | 5 files | 2 files |
| `core/semantic-lint` | 5 files | 2 files |
| `src/platform/contract` | 1 file | 6 files |
| `core/dot-vocab` | 3 files | 3 files |
| `core/validate` | 4 files | 2 files |
| `src/theme/color-scheme` | 1 file | 5 files |
| `core/graph-stats` | 3 files | 2 files |
| `core/structure-lint` | 3 files | 2 files |
| `src/platform/browser-export` | 4 files | 1 file |
| `src/preview/layout` | 3 files | 2 files |
| `src/toolbar/export-diagram` | 4 files | 1 file |
| `core/browser-graph-stats` | 3 files | 1 file |
| `core/format` | 1 file | 3 files |
| `core/parse-graph` | 2 files | 2 files |
| `core/render` | 1 file | 3 files |
| `core/scan-dot` | 0 files | 4 files |
| `src/menu/menu-template` | 1 file | 3 files |
| `src/session/session` | 3 files | 1 file |
| `core/export-pdf` | 2 files | 1 file |
| `core/measure-graph` | 1 file | 2 files |
| `core/page-geometry` | 1 file | 2 files |
| `electron/app-menu` | 2 files | 1 file |
| `src/menu/commands` | 2 files | 1 file |
| `src/preview/render` | 2 files | 1 file |
| `src/recent/recent-files` | 1 file | 2 files |
| `src/tabs/manager` | 1 file | 2 files |
| `src/toolbar/export-menu` | 1 file | 2 files |
| `src/toolbar/format` | 1 file | 2 files |
| `cli/args` | 1 file | 1 file |
| `core/apply-fixes` | 1 file | 1 file |
| `core/dot-catalog` | 0 files | 2 files |
| `core/dot-colors` | 0 files | 2 files |
| `core/normalize-svg` | 0 files | 2 files |

---

<a id="circular-dependency-analysis"></a>
## Circular Dependency Analysis

**No circular dependencies detected.**
---

<a id="visual-dependency-graph"></a>
## Visual Dependency Graph

```mermaid
graph TD
    subgraph Cli
        N0[args]
        N1[index]
    end

    subgraph Core
        N2[apply-fixes]
        N3[browser-graph-stats]
        N4[dot-catalog]
        N5[dot-colors]
        N6[dot-vocab]
        N7[edit-distance]
        N8[export-pdf]
        N9[export-png]
        N10[export]
        N11[format]
        N12[...11 more]
    end

    subgraph Electron
        N13[app-menu]
        N14[file-watcher]
        N15[main]
        N16[preload]
    end

    subgraph Autosave
        N17[constants]
    end

    subgraph Editor
        N18[autocomplete]
        N19[language]
        N20[linting]
        N21[search]
        N22[theme]
        N23[zoom]
    end

    subgraph Help
        N24[dialog]
    end

    subgraph Root
        N25[main]
        N26[vite-env.d]
    end

    subgraph Menu
        N27[commands]
        N28[menu-template]
    end

    subgraph Palette
        N29[command-palette]
    end

    subgraph Platform
        N30[browser-export]
        N31[browser]
        N32[contract]
        N33[global.d]
        N34[index]
    end

    subgraph Preferences
        N35[preferences-dialog]
    end

    subgraph Preview
        N36[layout]
        N37[render]
        N38[zoom]
    end

    subgraph Recent
        N39[recent-files]
    end

    subgraph Session
        N40[session]
    end

    subgraph Stats
        N41[stats-dialog]
    end

    subgraph Tabs
        N42[manager]
        N43[tab-bar]
    end

    subgraph Theme
        N44[color-scheme]
    end

    subgraph Toolbar
        N45[actions]
        N46[examples-menu]
        N47[export-diagram]
        N48[export-menu]
        N49[find]
        N50[format]
        N51[layout-engine]
        N52[new-diagram]
        N53[open-diagram]
        N54[pdf-options-dialog]
        N55[...5 more]
    end

    subgraph Utils
        N56[debounce]
    end

    subgraph Watch
        N57[file-watch]
        N58[watch-plan]
    end

    subgraph Window
        N59[state]
    end

    subgraph Workspace
        N60[resize]
    end

    subgraph Web
        N61[register.js]
    end

    N1 --> N2
    N1 --> N10
    N1 --> N11
    N1 --> N0
    N6 --> N4
    N6 --> N5
    N10 --> N8
    N10 --> N9
    N13 --> N28
    N13 --> N44
    N14 --> N58
    N15 --> N6
    N15 --> N10
    N15 --> N11
    N15 --> N32
    N15 --> N13
    N15 --> N14
    N16 --> N32
    N24 --> N34
    N25 --> N17
    N25 --> N18
    N25 --> N19
    N25 --> N20
    N25 --> N21
    N25 --> N22
    N25 --> N23
    N25 --> N24
    N25 --> N27
    N25 --> N28
    N25 --> N29
    N25 --> N34
    N25 --> N35
    N25 --> N37
    N25 --> N38
    N25 --> N39
    N25 --> N40
    N25 --> N41
    N25 --> N42
    N25 --> N43
    N25 --> N44
    N25 --> N45
    N25 --> N50
    N25 --> N51
    N25 --> N57
    N25 --> N59
    N25 --> N60
    N25 --> N31
    N27 --> N34
    N27 --> N28
    N28 --> N44
    N30 --> N36
    N30 --> N32
    N31 --> N3
    N31 --> N6
    N31 --> N11
    N31 --> N36
    N31 --> N39
    N31 --> N30
    N31 --> N32
    N33 --> N32
    N34 --> N32
    N35 --> N44
    N37 --> N56
    N39 --> N34
    N40 --> N17
    N40 --> N34
    N43 --> N42
    N44 --> N34
    N45 --> N46
    N45 --> N47
    N45 --> N48
    N45 --> N49
    N45 --> N50
    N45 --> N52
    N45 --> N53
```

---

<a id="summary-statistics"></a>
## Summary Statistics

| Category | Count |
|----------|-------|
| Total Source Files | 190 |
| Subsystems | 23 |
| Total Lines of Code | 20488 |
| Total Exports | 289 |
| Total Re-exports | 9 |
| Total Classes | 1 |
| Total Interfaces | 71 |
| Total Functions | 169 |
| Total Type Guards | 3 |
| Total Enums | 0 |
| Type-only Imports | 74 |
| Runtime Cyclic Components | 0 |
| Type-only Cyclic Components | 0 |
| Files in Runtime Cycles | 0 |
| Files in Type-only Cycles | 0 |

---

*Version*: 2.9.0
