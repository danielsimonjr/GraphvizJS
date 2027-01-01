<!-- repo-map:no-verification -->
<!-- GENERATED FILE -- do not edit by hand.
     Regenerate with `repo-tools map`. -->

# Test Coverage Analysis

## Summary

| Metric | Count |
|--------|-------|
| Total Source Files | 74 |
| Total Test Files | 89 |
| Source Files with Tests | 65 |
| Source Files without Tests | 9 |
| Coverage (raw, direct-import) | **87.8%** |
---

## Source Files Not Imported By A Test

The following 9 source files are not directly imported by any test file:

### root/

- `core/measure-graph.ts`
- `electron/app-menu.ts`
- `electron/file-watcher.ts`
- `electron/main.ts`
- `electron/preload.ts`
- `src/main.ts`
- `web/register.js`

### platform/

- `src/platform/browser-export.ts`

### watch/

- `src/watch/file-watch.ts`

---

## Source Files Imported By A Test

| Source File | Test Files |
|-------------|------------|
| `cli/args.ts` | `args.test.ts` |
| `cli/index.ts` | `cli.integration.test.ts`, `offset.test.ts` |
| `core/apply-fixes.ts` | `apply-fixes.test.ts` |
| `core/browser-graph-stats.ts` | `graph-stats.test.ts` |
| `core/dot-catalog.ts` | `dot-catalog.test.ts`, `dot-vocab.test.ts` |
| `core/dot-colors.ts` | `dot-colors.test.ts`, `dot-vocab.test.ts` |
| `core/dot-vocab.ts` | `dot-catalog.test.ts`, `dot-vocab.test.ts`, `autocomplete.test.ts`, `language.test.ts` |
| `core/edit-distance.ts` | `edit-distance.test.ts` |
| `core/export-pdf.ts` | `export-pdf.test.ts` |
| `core/export-png.ts` | `export-png.test.ts` |
| `core/export.ts` | `export.test.ts` |
| `core/format.ts` | `format.test.ts`, `format.test.ts` |
| `core/graph-stats.ts` | `graph-stats.test.ts` |
| `core/normalize-svg.ts` | `export-pdf.test.ts`, `export-png.test.ts`, `normalize-svg.test.ts` |
| `core/page-geometry.ts` | `export-pdf.test.ts` |
| `core/parse-graph.ts` | `parse-graph.test.ts` |
| `core/render.ts` | `export-pdf.test.ts`, `export-png.test.ts`, `normalize-svg.test.ts`, `render.test.ts`, `validate.test.ts` |
| `core/scan-dot.ts` | `scan-dot.test.ts` |
| `core/semantic-lint.ts` | `semantic-lint.test.ts` |
| `core/structure-lint.ts` | `structure-lint.test.ts` |
| `core/types.ts` | `semantic-lint.test.ts`, `structure-lint.test.ts`, `validate-diagram.test.ts`, `language.test.ts`, `linting.test.ts`, `layout.test.ts`, `session.test.ts`, `manager.test.ts`, `export-menu.test.ts` |
| `core/validate.ts` | `validate-diagram.test.ts` |
| `autosave/constants.ts` | `session.test.ts` |
| `editor/autocomplete.ts` | `autocomplete.test.ts` |
| `editor/language.ts` | `language.test.ts` |
| `editor/linting.ts` | `linting.test.ts` |
| `editor/search.ts` | `search.test.ts` |
| `editor/theme.ts` | `theme.test.ts` |
| `editor/zoom.ts` | `zoom.test.ts` |
| `help/dialog.ts` | `dialog.test.ts` |
| `menu/commands.ts` | `commands.test.ts` |
| `menu/menu-template.ts` | `menu-template.test.ts`, `layout.test.ts` |
| `palette/command-palette.ts` | `command-palette.test.ts` |
| `platform/browser.ts` | `browser.test.ts` |
| `platform/contract.ts` | `dialog.test.ts`, `index.test.ts`, `color-scheme.test.ts`, `export-diagram.test.ts`, `open-diagram.test.ts`, `save-as.test.ts`, `save-diagram.test.ts`, `state.test.ts` |
| `platform/index.ts` | `dialog.test.ts`, `index.test.ts`, `color-scheme.test.ts`, `export-diagram.test.ts`, `open-diagram.test.ts`, `save-as.test.ts`, `save-diagram.test.ts`, `state.test.ts` |
| `preferences/preferences-dialog.ts` | `preferences-dialog.test.ts` |
| `preview/layout.ts` | `layout.test.ts` |
| `preview/render.ts` | `render.test.ts` |
| `preview/zoom.ts` | `zoom.test.ts` |
| `recent/recent-files.ts` | `browser.test.ts`, `recent-files.test.ts` |
| `session/session.ts` | `session.test.ts` |
| `stats/stats-dialog.ts` | `stats-dialog.test.ts` |
| `tabs/manager.ts` | `manager.test.ts`, `tab-bar.test.ts` |
| `tabs/tab-bar.ts` | `tab-bar.test.ts` |
| `theme/color-scheme.ts` | `color-scheme.test.ts` |
| `toolbar/actions.ts` | `actions.test.ts` |
| `toolbar/examples-menu.ts` | `examples-menu.test.ts` |
| `toolbar/export-diagram.ts` | `export-diagram.test.ts` |
| `toolbar/export-menu.ts` | `export-menu.test.ts` |
| `toolbar/find.ts` | `find.test.ts` |
| `toolbar/format.ts` | `format.test.ts` |
| `toolbar/layout-engine.ts` | `layout-engine.test.ts` |
| `toolbar/new-diagram.ts` | `new-diagram.test.ts` |
| `toolbar/open-diagram.ts` | `open-diagram.test.ts` |
| `toolbar/pdf-options-dialog.ts` | `export-diagram.test.ts`, `pdf-options-dialog.test.ts` |
| `toolbar/recent-menu.ts` | `recent-menu.test.ts` |
| `toolbar/save-as.ts` | `save-as.test.ts` |
| `toolbar/save-diagram.ts` | `save-diagram.test.ts` |
| `toolbar/shortcuts.ts` | `shortcuts.test.ts` |
| `toolbar/theme-button.ts` | `theme-button.test.ts` |
| `utils/debounce.ts` | `debounce.test.ts` |
| `watch/watch-plan.ts` | `watch-plan.test.ts` |
| `window/state.ts` | `state.test.ts` |
| `workspace/resize.ts` | `resize.test.ts` |

---

## Test File Details

| Test File | Imports from Source |
|-----------|---------------------|
| `architecture/no-vacuous-assertions.test.ts` | 0 files |
| `architecture/renderer-purity.test.ts` | 0 files |
| `cli/args.test.ts` | 1 files |
| `cli/cli.integration.test.ts` | 1 files |
| `cli/dist.integration.test.ts` | 0 files |
| `cli/offset.test.ts` | 1 files |
| `core/apply-fixes.test.ts` | 1 files |
| `core/dot-catalog.test.ts` | 2 files |
| `core/dot-colors.test.ts` | 1 files |
| `core/dot-vocab.test.ts` | 3 files |
| `core/edit-distance.test.ts` | 1 files |
| `core/export-pdf.test.ts` | 4 files |
| `core/export-png.test.ts` | 3 files |
| `core/export.test.ts` | 1 files |
| `core/format.test.ts` | 1 files |
| `core/graph-stats.test.ts` | 2 files |
| `core/normalize-svg.test.ts` | 2 files |
| `core/parse-graph.test.ts` | 1 files |
| `core/render.test.ts` | 1 files |
| `core/scan-dot.test.ts` | 1 files |
| `core/semantic-lint.test.ts` | 2 files |
| `core/structure-lint.test.ts` | 2 files |
| `core/validate-diagram.test.ts` | 2 files |
| `core/validate.test.ts` | 1 files |
| `e2e/app-menu.spec.ts` | 0 files |
| `e2e/app.spec.ts` | 0 files |
| `e2e/editor-authoring.spec.ts` | 0 files |
| `e2e/editor-zoom.spec.ts` | 0 files |
| `e2e/examples.spec.ts` | 0 files |
| `e2e/export.spec.ts` | 0 files |
| `e2e/external-change.spec.ts` | 0 files |
| `e2e/file-operations.spec.ts` | 0 files |
| `e2e/keyboard-shortcuts.spec.ts` | 0 files |
| `e2e/per-doc-engine.spec.ts` | 0 files |
| `e2e/recent-files.spec.ts` | 0 files |
| `e2e/rendering.spec.ts` | 0 files |
| `e2e/save-as.spec.ts` | 0 files |
| `e2e/session-restore.spec.ts` | 0 files |
| `e2e/stats.spec.ts` | 0 files |
| `editor/autocomplete.test.ts` | 2 files |
| `editor/language.test.ts` | 3 files |
| `editor/linting.test.ts` | 2 files |
| `editor/search.test.ts` | 1 files |
| `editor/theme.test.ts` | 1 files |
| `editor/zoom.test.ts` | 1 files |
| `help/dialog.test.ts` | 3 files |
| `menu/commands.test.ts` | 1 files |
| `menu/menu-template.test.ts` | 1 files |
| `palette/command-palette.test.ts` | 1 files |
| `platform/browser.test.ts` | 2 files |
| `platform/index.test.ts` | 2 files |
| `preferences/preferences-dialog.test.ts` | 1 files |
| `preview/layout.test.ts` | 3 files |
| `preview/render.test.ts` | 1 files |
| `preview/zoom.test.ts` | 1 files |
| `recent/recent-files.test.ts` | 1 files |
| `session/session.test.ts` | 3 files |
| `stats/stats-dialog.test.ts` | 1 files |
| `tabs/manager.test.ts` | 2 files |
| `tabs/tab-bar.test.ts` | 2 files |
| `theme/color-scheme.test.ts` | 3 files |
| `toolbar/actions.test.ts` | 1 files |
| `toolbar/examples-menu.test.ts` | 1 files |
| `toolbar/export-diagram.test.ts` | 4 files |
| `toolbar/export-menu.test.ts` | 2 files |
| `toolbar/find.test.ts` | 1 files |
| `toolbar/format.test.ts` | 2 files |
| `toolbar/layout-engine.test.ts` | 1 files |
| `toolbar/new-diagram.test.ts` | 1 files |
| `toolbar/open-diagram.test.ts` | 3 files |
| `toolbar/pdf-options-dialog.test.ts` | 1 files |
| `toolbar/recent-menu.test.ts` | 1 files |
| `toolbar/save-as.test.ts` | 3 files |
| `toolbar/save-diagram.test.ts` | 3 files |
| `toolbar/shortcuts.test.ts` | 1 files |
| `toolbar/theme-button.test.ts` | 1 files |
| `tools/analyze.test.ts` | 0 files |
| `tools/categorize.test.ts` | 0 files |
| `tools/docs-check.test.ts` | 0 files |
| `tools/index.test.ts` | 0 files |
| `tools/ipc.test.ts` | 0 files |
| `tools/render.test.ts` | 0 files |
| `tools/rules.test.ts` | 0 files |
| `tools/scan.test.ts` | 0 files |
| `tools/site.test.ts` | 0 files |
| `utils/debounce.test.ts` | 1 files |
| `watch/watch-plan.test.ts` | 1 files |
| `window/state.test.ts` | 3 files |
| `workspace/resize.test.ts` | 1 files |
