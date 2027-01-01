# Changelog

All notable changes to GraphvizJS will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

- Add an installable web editor with offline layout, browser storage and SVG, PNG and PDF downloads.
- Use MathTS for zoom, fourJS for SVG geometry, SciEngJS for browser layouts and MemoryJS for desktop and CLI graph statistics.
- `bun run tools:deps` refreshes the application graph and repository reports, including direct test imports and package exports.

- **CI runs repo-tools 2.15.0.** The pin was 2.8.0. Three generated reports change: the current version classes an ambient `.d.ts` file that the compiler reads as a build entry, so `build-entry` moves from 23 to 24 and `orphan` from 2 to 1.

### Security

- The lockfile updates `js-yaml`, `ws` and `glob` to clear nine audit findings. The overrides for `rimraf` and `@electron/asar` select `glob` 15.

- The lockfile updates `minimatch` to 11.0.25 and `tar` to 8.2.2 to resolve the audit findings.

- The lockfile updates Vite, parse5 and semver. An override lets `app-builder-lib` use semver 7.8.6.

- Lockfile refresh clears the high and critical advisories reported by `bun audit` (cross-spawn, dompurify and 1 other (3 packages)). No dependency range and no source file changed.
- Scoped overrides raise `glob` to `^14.0.6` under `@electron/asar` and `rimraf` (GHSA-c6wh-w8c3-cv3g, moderate). No patched 7.x exists. Packaging calls `createPackageFromStreams`, which does not use glob. The `rimraf` copy serves `electron-winstaller` only, which the nsis target does not run.

### Fixed

- The two nested `overrides` entries `app-builder-lib/minimatch` and `@electron/universal/minimatch` were invalid keys: a bun install made npm fail with "Override without name" and installed nothing. They are now nested objects, which both bun and npm accept. `bun audit` reports no vulnerabilities.

### Security

- `tar` is pinned to `^8.0.0` through `overrides` (20 high advisories on 7.x). The parent `app-builder-lib` 26.18.0 is the latest release and still asks for `tar` 7. `bun audit fix` also takes `cross-spawn` to 7.1.0 (critical) and `ws` to 8.23.x (high).
- `bun audit fix` takes undici to 7.30.1 and 6.29.1, electron to 43.8.1 and fast-uri to 3.1.9 inside their ranges (high advisories published after the last master run).
- happy-dom (dev, test DOM) moves from ^20.10.2 to ^21.0.4 for the high advisory on 17.0.0 to 21.0.3.
- rimraf (dev) moves to ^6.1.4, which takes glob to 14.0.7 for the moderate advisory on 9.0.0 to 14.0.1. electron-builder (dev) moves to ^26.18.0 inside its range.

### Added

- **Website and searchable reference.** `bun run docs:site` builds the project page and the CLI, core and Electron reference. The Site workflow deploys both pages to GitHub Pages.

- **`renovate.json`: self-hosted Renovate config.** Renovate opens dependency-update pull requests for the bun-managed root, which Dependabot cannot update. The config sets no day or hour limit: the start time of the Renovate run is the only schedule. At most one pull request is open, and at most one new pull request opens per hour. Non-major `devDependencies` updates form one group. Lock file maintenance is on, with no day or hour limit, because Renovate does not read versions from `bun.lock`. Security alerts open pull requests at any time. The `github-actions` manager is off (this repository has no Dependabot entry for it), and `engines` and `packageManager` are never bumped.
- **The dependency graph has the package name.** `tools/dependency-graph` writes
  `metadata.name` into `dependency-graph.json`, read from `package.json`
  (`graphvizjs-desktop-client`). CI pins repo-tools 2.8.0 (was 2.2.7).

- **Three generated reports in `docs/architecture/`, and a CI check that they are fresh.**
  `FILE_INVENTORY.md`, `unused-analysis.md` and `duplicate-symbols.md`, with the `.json` file of
  each, come from `repo-tools map` 2.2.7. That version reads the entry files from the `tsc -p`
  scripts of `package.json`, the tsconfig files, the entry, input, setupFiles and globalSetup keys
  of the root configs, and the module scripts of `index.html`, so `src/main.ts`, `electron/main.ts`,
  `electron/preload.ts` and the CLI count as entry files (44 reachable, 23 build entries,
  2 orphan files; the two orphans are the ambient `.d.ts` files). `duplicate-allowlist.json` lists
  the four renderer wrappers in `src/platform/index.ts` that share a name with a function in
  `core/` (three) or `electron/` (one); without it the report calls them true duplicates. The `docs` job now pins repo-tools 2.2.7,
  writes a fresh map outside the repository, and fails when a committed report differs. The
  Simplified Technical English check runs `repo-tools ste docs/architecture README.md`, so it also
  reads the generated reports: since 2.2.7 their text is short enough to pass, and the tool exits 2
  when a path does not exist. The notes at the top of `duplicate-symbols.md` still name `mathTyped`,
  which this repository does not use; the tables carry the measured facts. `TEST_COVERAGE.md` is
  not committed. Its heading says "Source Files Without Test Coverage" over the six files that it lists. No unit
  test imports them, and the end-to-end specs cover them (`app-menu.spec.ts` the app menu,
  `external-change.spec.ts` the file watcher, and every spec runs `electron/main.ts`,
  `electron/preload.ts` and `src/main.ts`), so the heading misstates the coverage of this
  repository.

- **The two doc gates run in CI.** A new `docs` job in `.github/workflows/test.yml` runs
  `repo-tools check . --docs=docs/architecture`, `repo-tools ste docs/architecture` and
  `repo-tools docs check` for `src`, `core`, `cli` and `electron`. The job installs a pinned
  `@danielsimonjr/repo-tools` version.
- **Doc comments for 104 exported symbols.** All 189 exported symbols that the gate counts, and
  all 15 exported constants, in `src`, `core`, `cli` and `electron` now carry a doc comment. The gate
  does not count constants. `repo-tools docs check` passes for the four folders. The change adds
  comments only. No code line changed.
- **A `## Verification` block in each hand-written architecture document** (OVERVIEW,
  ARCHITECTURE, COMPONENTS, API, DATAFLOW). `repo-tools check` now verifies 20 claims in 5
  documents against the code.
- **A "Documentation" section in the README** that links the six architecture documents and names
  the commands that check them.
- **An end-to-end test for the shared editor zoom** (`test/e2e/editor-zoom.spec.ts`). It checks
  that a tab opened after a zoom starts at the current level, and that a zoom or a reset in one
  tab applies to every tab.

### Changed

- **Five end-to-end tests and seven unit tests assert what their names say, and the guard test also
  flags a step that a missing element skips.** The preview zoom test clicked each button only
  `if (await x.isVisible())` and asserted nothing about the zoom. It now clicks zoom in twice, zoom
  out, reset and zoom out, and after each click it asserts the percent text (125%, 150%, 125%, 100%,
  75%) and the `scale()` transform of the SVG. The example tests asserted `length > 0` before the click
  and waited for an SVG that the first render had already put on the page, so the example did not
  matter. They now read the `.dot` files of `src/examples` and assert that the editor holds the text of
  the example (white space ignored), and that a label of the example that the first render does not
  show appears in the SVG. The test with two examples said that the second example replaces the
  first one. The app opens each example in a new tab and hides the old editor, so the test is now named
  for that: the tab count goes from 1 to 2 to 3, and the editor and the preview follow the second
  example. The SVG export test asserted `toBeEnabled` on an item that no code disables. It now types a
  diagram, exports SVG, polls the saved file until it holds the last node name (the file exists,
  empty, before the write ends), and asserts the node names of the diagram and that the start text
  is not in the file. The unit tests that asserted `toBeDefined()` or `toBeTruthy()` now assert the
  effect: the Mod-=, Mod-+, Mod-- and Mod-0 keys change the editor zoom level and font size, a new
  editor starts at 16px, the theme sets the border, background, caret, gutter, font and line height
  from the `--editor` variables, the search panel opens at the top, and `lintGutter()` adds the lint
  gutter. Seven tests that asserted only that a member exists (a type that tsc already guarantees) or
  that an extension could be built are deleted. The behavior tests of the same modules cover them.
  `test/architecture/no-vacuous-assertions.test.ts` also fails on an `if` that awaits `isVisible`,
  `isHidden`, `isEnabled`, `isDisabled`, `isChecked`, `isEditable` or `count`, with `!`, `(`, `&&` or
  `||` before the query. It does not flag a query that the test stores first, and it does not scan
  helper files. Each rewritten test failed against a change of the source that it must catch (12
  changes for the end-to-end tests, 13 for the unit tests, and 2 for the guard), and the old zoom test
  fails the guard. The helpers `readExamples`, `withoutWhiteSpace` and the `zoomLevel` selector are new
  in `test/e2e/helpers.ts`. `.claude/CLAUDE.md` and `ARCHITECTURE.md` name the new check. The line
  counts in `FILE_INVENTORY` and the counts in the Verification tables of four architecture
  documents (lines of code, exports, interfaces, functions) follow the new test files. No source
  file changed.
- **Eight end-to-end tests assert what their names say, and a guard test keeps always-true assertions out.**
  Four assertions could not fail: `expect(svgVisible || hasError || true)` in the empty-editor test,
  `expect(isVisible || true)` in the Ctrl+? test, and `expect(hasFocus >= 0)` in the Tab test and in the
  export-menu arrow-key test. Four more were weak: the invalid-DOT test checked the CSS class and never
  read the message, and the three editor-zoom shortcut tests checked only that the editor is visible.
  Each test now asserts the behavior in its name:
  the empty editor shows the `preview-empty` message and no SVG, also after an error (the old test never
  emptied the editor, because `keyboard.type('')` types nothing, so `setEditorContent` now presses Delete
  for empty content); the invalid-DOT test reads the heading and the Graphviz syntax-error message;
  Ctrl+? opens the help dialog (the old test pressed `Control+Shift+/`, which sends the key `/`, not
  `?`) and a new test shows that a bare `?` typed in the editor does not; Tab moves focus from New to
  Open to Save; ArrowDown on the export button opens the menu and focuses its first item (the menu has
  no arrow-key movement between its items, so the old name described a feature that does not exist);
  and Ctrl+=, Ctrl+- and Ctrl+0 set the editor font size to 18px, 14px and 16px.
  The new `test/architecture/no-vacuous-assertions.test.ts` fails when a `*.test.ts` or `*.spec.ts` file
  holds `expect(x || true)`, `expect(count >= 0).toBe(true)`, `expect(n).toBeGreaterThanOrEqual(0)` or
  `expect(true).toBe(true)`, also when the call spans lines. Three unused e2e helpers
  (`clickToolbarButton`, `openExportMenu`, `selectExample`), the unused `configureMockSvg` and an unused
  import are deleted, and `activeEditorScroller` moves into `test/e2e/helpers.ts` for the two specs that
  read the font size. The `unused-analysis` report now lists 0 exports as unreferenced anywhere. No
  source file changed.
- **Two weak tests now assert what their names say.** `test/editor/language.test.ts` only checked
  that a document contained the text that the test had put in; it never read the highlighting. It
  now reads the syntax tree and asserts the token type of each keyword, attribute name, string,
  comment, operator and number, with a control that builds no tokens when the language is missing,
  and a test that the vocabulary drives the keywords and attribute names. The old HTML-label input
  (`label=<table>...`) was not valid DOT; the test now uses `label=<<table>...</table>>`.
  `test/toolbar/actions.test.ts` passed null for the save-as, find, format and recent elements, so
  it never ran those four setups. It now clicks each of the four buttons and asserts the effect.
  No source file changed. The generated dependency graph lists one new test import, and the
  line count in three architecture documents follows the new test lines.
- **The README is in Simplified Technical English, and CI checks it.** `repo-tools ste` reported
  10 long sentences in the README. They are now short sentences with the same facts. The file list
  of `core/` is a nested list. The `docs` job runs `repo-tools ste docs/architecture README.md`,
  so a new long sentence in the README fails the job.
- **`bun run typecheck` checks `test/` too.** `tsconfig.json` listed `src`, `electron`, `tools`,
  `core` and `cli`, so a test fixture could drift from the type it stands for and no gate failed
  (Vitest strips types and checks none). With `test/` in the list, the typecheck found 40 errors in
  7 test files; all are fixed at their cause. A fixture now builds its data from the real function
  or the real type (`buildDotVocabulary()`, `SessionTab`, `ToolbarActionsOptions`), a stale option
  that the code no longer reads (`schedulePreviewRender`) is gone from the toolbar actions test,
  and the CI `typecheck` step covers the tests.
- **The dependency-graph generator marks its reports as having no verifiable claim.**
  `tools/dependency-graph` writes `<!-- repo-map:no-verification -->` after the do-not-edit
  banner of `DEPENDENCY_GRAPH.md`, so `repo-tools check` skips the generated report by design.
  A test covers the marker.
- **The architecture documents follow ASD-STE100.** The 19 problems that `repo-tools ste`
  reported in four documents are fixed. The documents no longer carry version, date or
  maintainer lines, because the CHANGELOG records them.
- **Size counts name their scope.** `tools/dependency-graph` counts `src/`, `core/`, `cli/` and
  `electron/` (67 files, 8,351 lines of code, 22 modules, 204 exports). `repo-tools map` counts
  every source file of the repository (173 files, 18,850 lines of code, 4 modules, 279
  exports). The line count of `tools/dependency-graph` grew because of the new doc comments.
- **The `dot:vocabulary` payload carries the color-typed attribute names.** `core/dot-vocab.ts`
  exports `buildDotVocabulary()`, and the IPC handler returns its result. The new field
  `colorAttributes` comes from `DOT_COLOR_ATTRIBUTES` in `core/dot-colors.ts`, the list that the
  color lint reads. The completion source no longer keeps a list of its own. The architecture
  documents describe the whole payload; they named only two of its fields before.
- **`createEditorZoomController` holds one level for many editors.** The function takes the
  compartment, the optional callback and the optional initial level, and returns a controller with
  `attach` and `detach` next to the zoom actions. It no longer takes an editor.
  `TabState.editorZoomLevel` is removed: the field was always 0 and no code read it.

### Fixed

- **A strict graph counted its repeated edges.** Graphviz draws one edge for one pair of nodes in
  a `strict` graph: a later edge statement for the same pair names the edge again. `parseGraph`
  kept every statement, so the statistics (the Stats dialog and `graphvizjs stats`) counted too
  many edges, and `strict graph { a -- b; b -- a }` reported a cycle. A strict graph now merges
  a repeated pair into its first edge: the pair is ordered in a digraph and unordered in a
  graph. A self-loop stays allowed. A graph that is not strict keeps every edge, as before.
- **`labelfontcolor` was not treated as a color attribute.** The Graphviz attributes table types
  it as a color that only edges use. The color list and the attribute catalog left it out, so the
  invalid-color lint skipped it and the editor offered no color completions for it. It is now in
  both. A test checks the color list against the six color attributes of the Graphviz table. A
  `labelfontcolor` on a node or a graph now gets a wrong-context warning, as the other edge
  attributes do.
- **The notes about `bootstrap()` and `src/window/` were wrong.** `src/window/state.ts` holds only
  the load and save of the editor zoom; the main process saves and restores the window bounds and
  the maximized state (store key `windowState`). `.claude/CLAUDE.md`, `AGENTS.md`, `README.md` and
  the architecture documents said that the window module saves the window state, and the
  bootstrap list in `.claude/CLAUDE.md` put the steps in the wrong order. They now match
  `src/main.ts` and `electron/main.ts`.
- **A new tab started at the zoom of the app start, and each tab kept its own editor zoom.**
  `main.ts` read the saved level once and gave it to the controller of every tab that opened
  later, and each controller kept a level of its own. After a zoom in one tab, a new tab and the
  other tabs showed a different font size. One controller now holds the level for all editors. An
  editor follows the level from the moment it is attached, and a change applies to every attached
  editor.
- **A superseded preview render could replace the new diagram with an error.** `createPreview`
  checked the stale token on success but not in its `catch` block. A slow render that failed after
  a newer render had succeeded showed its error and called `onRenderError`. A failure of a
  superseded render is now dropped.
- **The editor zoom level and the font size could disagree at start.** An initial level of 0 was
  kept as the level, but a truthiness test skipped the font change, so `getLevel()` returned 0
  while the font kept its default size. A level above the limits, or one that is not a number,
  reached the font size unchecked. The initial level now moves into the limits of 0.5 and 3 (a
  value that is not a finite number gives 1), and the font changes whenever the level is not 1.
- **`pencolor=` got no value completions.** The completion source kept its own list of color
  attributes, and the list left out `pencolor`. The list now comes from core (see Changed), and a
  test checks that it equals the attributes that the attribute catalog marks as color.
- **OVERVIEW claimed the app is cross-platform.** The desktop app ships for Windows only:
  `electron-builder.yml` builds an NSIS installer and nothing else. The document now says so.
- **Five statements in the architecture documents did not match the code.** The documents said that
  the editor quick-fix uses `applyFixes` (only the CLI does), that a parallel directed edge is a
  cycle (only the undirected check says so), that the parser handles arbitrary nesting (it skips
  blocks deeper than 500 levels), that the command palette entry is "Graph Statistics" (it is "Show
  Graph Statistics"), and they listed a `bootstrap()` sequence that differs from `src/main.ts`.
  Each statement now matches the code.
- **COMPONENTS and DATAFLOW described `createPreview` as returning an object.** It returns a
  function, `schedulePreviewRender(doc)`. Both documents now show the real signature.
- **E2E suite could not run after the Bun move.** `test/e2e/global-setup.ts`
  hardcoded `execSync('pnpm build')`. With pnpm gone from CI, every e2e run died
  in `globalSetup` with `'pnpm' is not recognized` before a single test executed.
  It now calls `bun run build`. The first migration commit swept manifests and
  workflows but not source, so this was missed; the local unit suite never
  invokes e2e and could not have caught it.
- Remaining `pnpm` invocations in README, AGENTS.md, `.claude/CLAUDE.md`,
  `docs/architecture/`, `todo.md`, and the CLI/tooling help strings now name
  Bun. Generated dependency-graph docs regenerated to match the new header.
  Historical records (`docs/planning/*.json`, `docs/superpowers/`, earlier
  CHANGELOG entries) are left as written -- they record what was true then.

### Security

- **Lockfile raised for new advisories; two declared ranges raised with it.** `bun audit` read
  17 findings on `master` (1 critical, 3 high, 10 moderate, 3 low), and the CI `test` job stopped at
  its Audit dependencies step before it ran a single test. `bun.lock` now resolves `electron`
  43.7.6 (one moderate), `vite` 7.3.7 and 8.2.4 (dev-server findings and `launch-editor`
  findings, two of them high), `dompurify` 3.4.17 (a critical, a high and a low, reached
  through `jspdf`) and `vitest` with its `@vitest` packages 4.1.12 (two moderate against
  `@vitest/mocker`). `bun audit` now reads no vulnerabilities. The ranges of `vitest` and
  `@vitest/coverage-v8` rose to `^4.1.12`. `vitest` pins its `@vitest/mocker` to its own
  version, so a range that admits 4.1.8 to 4.1.11 can resolve the vulnerable tree again on a fresh
  lockfile, and `@vitest/coverage-v8` must match the `vitest` version. The other ranges already
  admit the fixed versions.
- **Lockfile raised for four packages that have fixed advisories.** `bun.lock`
  now resolves `dompurify` 3.4.16 (two low advisories), `fast-uri` 3.1.8 (one
  moderate), `http-cache-semantics` 4.3.0 (one high) and `source-map-js` 1.2.2
  (one high). Every declared range
  already admits these versions, so no declared range needs to change. On a
  clean install, `bun audit` reads 15 findings on `master` and none with all
  the security entries of this section.
- **`global-agent` pinned to `^4.1.3` with an `overrides` entry.** The last
  open finding was `sprintf-js` (GHSA-hp3w-g68c-fv3c). It has no fixed release,
  because 1.1.3 is the latest and is inside the affected range. The only path
  to it in the dev tree was `electron-builder` > `app-builder-lib` >
  `@electron/get` 3.1.0 > `global-agent` 3.0.0 > `roarr` > `sprintf-js`.
  `global-agent` 4.x does not depend on `roarr`, so the override removes
  `roarr`, `sprintf-js` and five other packages from the lockfile.
  `@electron/get` loads `global-agent` only inside `initializeProxy()`, which
  runs when `ELECTRON_GET_USE_PROXY` is set or when a caller invokes it, and it
  reads only `bootstrap()`. `global-agent` 4.1.3 exports `bootstrap()` and
  needs Node 10 or later. The packaged app does not change. Remove the override
  when `electron-builder` moves to `@electron/get` 5, which drops `global-agent`.
- **`pnpm-workspace.yaml` removed and replaced by an audit gate.** It carried
  seven transitive security overrides that Bun does not read, so they were
  silently unenforced after the move. Bun's own resolution already lands at or
  above every floor those overrides set (undici 6.28.1/7.29.1, brace-expansion
  1.1.18/2.1.4/5.0.9, fast-uri 3.1.7, js-yaml 4.3.2, dompurify 3.4.15), and
  `bun audit` reports no vulnerabilities across 554 packages.
  The overrides are **not** ported to npm-style `overrides`: three majors of
  `brace-expansion` coexist in the tree and a flat override would downgrade two
  of them, and an exact-version pin becomes the blocker the moment that version
  gets its own advisory. Instead `bun run audit` is a CI step, so a regression
  **fails** rather than going unnoticed.
- `trustedDependencies` (`canvas`, `esbuild`, `electron-winstaller`) ports
  pnpm's build allow-list; Bun blocks install scripts by default. `canvas` is
  the load-bearing one: it is a direct production dependency whose `install`
  script builds the native binding the PDF export path needs. Omitting it made
  three tests fail on a clean CI install with
  `Cannot find module '../build/Release/canvas.node'` while passing locally,
  because the local tree still held a binding built during the pnpm era.
  `core-js`'s install script stays blocked -- it only prints a donation banner.
- **`brace-expansion` lockfile entries raised to the latest release of each
  line** (5.0.9 to 5.0.12, 2.1.4 to 2.1.7, 1.1.18 to 1.1.21). Three
  denial-of-service advisories (GHSA-6j4f-fj2g-mc7p, GHSA-qhr7-859c-m2p7 and
  GHSA-q2hr-2g5m-vwhr) cover the earlier versions. No copy is reachable from
  the runtime `dependencies`, so the packaged app does not change. Only
  `bun.lock` changes.

### Changed

- **Toolchain moved from pnpm to Bun.** `packageManager` is now `bun@1.4.2`,
  `engines.bun` requires `>=1.4.2`, and TypeScript moves to `^7.0.2`.
  `pnpm-lock.yaml` is replaced by `bun.lock`. The `prepack` script calls
  `bun run build:cli`. CI installs Bun with `oven-sh/setup-bun` and runs
  `bun install --frozen-lockfile`.
- **`svg2pdf.js` pinned to exactly `2.7.0`** (was `^2.7.0`). This is deliberate
  and must not be relaxed to a range until upstream fixes its manifest.
  `2.8.0` (2026-08-27) added `"type": "module"` to the package while leaving
  `main` pointing at the UMD build (`dist/svg2pdf.umd.min.js`) and shipping no
  `exports` map. Under ESM resolution the bare specifier therefore resolves to
  the UMD file and yields **zero exports**, which surfaces here as
  `TypeError: Cannot read properties of undefined (reading 'jsPDF')` in the PDF
  export path. `2.7.0` carries no `type` field and resolves correctly.
  Measured on a clean install: `import('svg2pdf.js')` returns an empty namespace
  on 2.8.1; `import('svg2pdf.js/dist/svg2pdf.es.min.js')` works. That subpath is
  *not* used as the fix, because it only resolves while the package lacks an
  `exports` map — the upstream fix would break it. Not reported upstream as of
  2026-09-07; revisit the pin once a release restores ESM resolution.

## [2.8.1] - 2026-08-13

Security/dependency patch release. **No feature work** — the last feature release
was `v2.8.0` (graph statistics). Everything below is transitive-advisory
remediation plus a one-off history reconciliation.

> **On the commit count:** a naïve `git log v2.8.0..HEAD` reports ~27 commits and
> is misleading. This repo has **two root commits**: the GitHub remote carried the
> original v1 Tauri app while this tree carried the v2 line (headless core, CLI,
> Electron migration), on histories sharing **no** ancestor. `c02f45e` reconciled
> them, and that merge is **content-neutral** — `git diff c02f45e^1 c02f45e` is
> empty. So the v1 commits it pulled into the graph are history, not new work.
> The real mainline delta since `v2.8.0` is **6 first-parent commits**: five
> dependency/security patches and one docs change.

Gate for this release: `typecheck` clean, `biome check` clean over 205 files,
**700/700 unit tests** passing.

> ⚠ **No signed installers are attached to this release.** Prior releases shipped
> them, but they are built locally and code-signing needs the maintainer's
> certificate. This tag records the security-patched source state; rebuild and
> sign installers separately if binaries are needed.

### Security — js-yaml, dompurify (2026-08-13)

Two transitive advisories, both fixable only by override: `jspdf@4.2.1` and
`electron-builder@26.15.3` are each already the latest published release, so
there is no parent to upgrade to.

- `js-yaml@4.3.0` (**high**) → `4.3.1`, reached through the electron-builder
  tooling (`app-builder-lib` → `builder-util`), a devDependency. `app-builder-lib`
  declares `js-yaml: ^4.1.0`, so the patched version sits inside the range it
  already asked for — the override satisfies the declared contract rather than
  overriding against it.
- `dompurify@3.4.12` (medium) → `3.4.13`, reached through `jspdf` and
  `svg2pdf.js`. This one is a **runtime** dependency on the PDF export path, not
  build tooling, so it is the more consequential of the two.

Both entries are **major-scoped** (`js-yaml@4`, `dompurify@3`) rather than bare.
Only one major of each is in the tree today, so a bare entry would behave
identically right now — and would silently force a *future* v3 js-yaml consumer
up to v4, which is exactly the breaking change these overrides exist to avoid.
Scoping costs nothing and removes that trap.

Verified: both resolve to the patched versions, and typecheck, Biome (205
files), and the full suite (70 files, 700 tests) are green.

### Security — undici 6.x, fast-uri, brace-expansion (2026-08-04)

A second wave, and two of the three were **caused by this repo's own overrides
pinning exact vulnerable versions** — the failure mode worth remembering.

- `undici@6.27.0` (3 medium) — the copy `node-gyp@12.4.0` pins, flagged shortly
  after the note below said it was unflagged. Fixed with a new
  `undici@<6.28.0: ">=6.28.0"` override, since node-gyp pins rather than ranges.
- `fast-uri` 3.1.4 -> 3.1.5 (high) — `pnpm update` could not move it because
  `pnpm-workspace.yaml` **already pinned `fast-uri: 3.1.4` exactly**. The pin
  itself was the blocker; bumped to 3.1.5.
- `brace-expansion@5` pin 5.0.7 -> 5.0.9 — not flagged here yet, but 5.0.7 sits
  inside GHSA-rgw5-rvv9-x895 (`4.0.0 - 5.0.8`). Fixed pre-emptively rather than
  waiting for the alert.

**An exact-version override is a liability the moment that version gets an
advisory** — it defeats the very updates meant to fix it, and reads like a
resolver problem rather than a self-inflicted pin. Prefer a range.

Verified: install, typecheck, build and `pnpm test` **700 tests across 70 files**.

### Security — undici 7.28.0 -> 7.29.0 (2026-08-04)

Clears both open alerts (1 high + 1 medium). Lock-only via `pnpm update -r`; no
manifest changed. `undici` is transitive only — nothing here declares it directly.

**Left in place deliberately:** a second `undici@6.27.0` remains, pinned by
`node-gyp@12.4.0`. That version *is* below the 6.28.0 fix line, but it is not
currently flagged here, `node-gyp` pins it rather than ranging it so no in-range
update reaches it, and it is build tooling that ships in nothing. Recorded rather
than papered over; revisit if GitHub raises it.

Verified: `pnpm install`, `typecheck`, `build`, `graph:check` all clean and
`pnpm test` **700 tests across 70 files** passing.


## [2.8.0] - 2026-07-09

### Added

- **Graph statistics.** A `stats` capability that analyses DOT structure —
  node/edge/subgraph/cluster counts, directed?/strict?, roots/leaves/isolated,
  self-loops, and cycle detection (directed via 3-color DFS, undirected via
  union-find). Available as `graphvizjs stats [--json]`, over the `dot:stats`
  IPC channel, and as a **Graph Statistics** dialog (command palette ▸ Show
  Graph Statistics, or View ▸ Graph Statistics…). Built on a new pure
  structural DOT parser (`core/parse-graph.ts`) plus metrics
  (`core/graph-stats.ts`) — the reusable foundation for future graph-intelligence
  features. The parser is Graphviz-faithful (implicit node creation, subgraph
  endpoint expansion, port/HTML/quoted ids) and never throws on any input. The
  standalone CLI executable (`pnpm build:cli:exe`) now also covers `stats`.

## [2.7.0] - 2026-07-08

### Added

- **Semantic lint + quick fixes.** Five new rule families surface as structural
  warnings alongside the existing delimiter-balance/unknown-attribute-name checks:
  invalid enum attribute values (e.g. `rankdir=TP`, with a "did you mean `TB`?" typo
  suggestion), invalid color values (e.g. `color=rd`, with a "did you mean `red`?"
  suggestion), attributes used in the wrong statement context (e.g. `rankdir` on a
  node), and duplicate-attribute / undefined-cluster (`lhead`/`ltail` referencing a
  subgraph that was never declared) checks. Each finding may carry a one-click quick
  fix: the editor now offers a CodeMirror code action on applicable diagnostics, and
  `graphvizjs validate --fix` applies every available fix and writes the corrected
  source to `-o <path>` or stdout. `--json` output now includes each finding's stable
  `code` and its `fix` (when one exists). Autocomplete also gained attribute-value and
  color completions, backed by the same attribute catalog the linter checks against.
- **Standalone CLI executable.** `pnpm build:cli:exe` bundles the `graphvizjs` CLI + core +
  the inlined-WASM Graphviz engine into a single executable (via Node's Single Executable
  Applications), runnable with no Node install. Covers the pure/WASM subset — `format`,
  `validate`, and `render→svg`; `render→png/pdf` still need the native install
  (`pnpm build:cli`).

### Changed

- The native export dependencies (`@resvg/resvg-js` for PNG; `canvas` + `jsdom` for PDF) are
  now loaded lazily on first use, so importing the core for render/validate/format (and
  bundling the CLI) no longer pulls the native binaries. `toPngBytes` is now async.

## [2.6.0] - 2026-07-07

### Added

- **`graphvizjs validate` CLI command.** Validates a `.dot` file (or stdin) and reports both
  Graphviz syntax errors and structural warnings. `--json` emits a machine-readable
  `{ input, engine, valid, syntax, structural[] }`; exit codes are `0` valid, `1` invalid
  (syntax error, or `--strict` with warnings), `2` usage. Serves as a headless oracle for
  troubleshooting the desktop UI: run the same input through the CLI to localize a bug to
  `core/` versus the renderer/IPC.
- **`graphvizjs format` CLI command.** Reformats a `.dot` file (or stdin) via the shared core
  formatter, writing to `-o <path>` or stdout.

### Changed

- **DOT language tooling relocated into `core/`.** The literal-aware scanner, keyword/attribute
  vocabulary, structural lint, and formatter now live in `core/` (`scan-dot`, `dot-vocab`,
  `structure-lint`, `format`, `validate`), giving the CLI and the renderer one shared
  implementation. The renderer reaches them over IPC: `render:validate` now returns combined
  `{ syntax, structural }` diagnostics, and new `dot:format` / `dot:vocabulary` channels back the
  Format action and editor highlighting/autocomplete. No user-visible behavior change.

## [2.5.0] - 2026-07-05

### Added

- **Preferences dialog.** Opened with **Cmd/Ctrl+,** (Edit ▸ Preferences… on Windows/Linux, the
  app menu on macOS) or the command palette. Its Appearance section hosts the theme selector
  (System/Light/Dark), wired to the live theme so a change applies and persists immediately. Built
  to grow additional settings.

## [2.4.0] - 2026-07-05

### Added

- **Application icon.** Replaced the default Electron icon with an on-brand directed-graph mark
  (`build/icon.svg` → `build/icon.png` via `pnpm build:icon`, using the bundled resvg renderer).
  electron-builder embeds it in the Windows installer and executable; the window uses it in dev.

## [2.3.0] - 2026-07-05

### Added

- **Command palette (Ctrl/Cmd+Shift+P).** Fuzzy-search and run any command — new/open/save,
  export (SVG/PNG/PNG 2×/PDF), undo/redo, find, format, zoom, every layout engine, theme, and
  help — with ↑/↓ to move, Enter to run, Esc to dismiss. Also reachable from **View ▸ Command
  Palette…**. The command list is built from the same handlers the menus use.

## [2.2.0] - 2026-07-05

### Added

- **Theme toggle (System / Light / Dark).** The dark theme is now selectable from **View ▸ Theme**
  (a radio submenu reflecting the current choice) and a toolbar button that cycles the three modes.
  **System** follows the OS and updates live; the choice persists across launches (store key
  `colorScheme`) and is applied at startup before the editor loads to avoid a flash. Because the
  theme is CSS-variable-driven, one toggle re-themes the whole app including the CodeMirror editor.
- **Architecture enforcement in the dependency-graph tool.** `pnpm graph:check` verifies the
  headless-core layer policy (`core/` is a leaf, `cli/` → `core/` only, `electron/` → `core/` plus
  only the shared pure renderer modules `menu`/`watch`/`platform`, and the renderer may import
  `core/` only as type-only `core/types`) plus no runtime cycles, a fully-wired IPC surface, and a
  **non-stale committed report** (it re-renders in memory and fails if `docs/architecture/` drifted
  from source) — exiting non-zero on any violation. Now a CI gate. `pnpm graph -- --impact <file>`
  prints a file's transitive reverse-dependencies (blast radius). The written report gained an
  "Architecture rules" section. Dev-tooling only; no app behavior change.

### Fixed

- **Dependency-graph tool now parses dynamic `import()`.** The scanner only read static
  `import … from`, so files imported via `await import('…')` (the pattern in several test suites)
  were invisible — causing false "uncovered" rows for `src/help/dialog.ts`, `src/preview/render.ts`,
  and `src/toolbar/actions.ts`, and a false "unused export" for `isGraphvizReady`. Dynamic imports
  (destructured or bare) are now recorded, so coverage, edges, and unused-export detection are
  accurate. Dev-tooling only.

### Changed

- **Dependency-graph tool (`pnpm graph`)** now treats `.js`/`.jsx`/`.mjs`/`.cjs` files as
  first-class source (not just `.ts`) and resolves a `.js` import specifier to either its `.ts`
  sibling (TS-ESM) or a real same-name `.js` file. It also reports **dormant files** — files that
  have importers but are unreachable from any entry-like or test root (dead import clusters the
  zero-importer "unused files" check cannot see). Dev-tooling only; no app behavior change.

## [2.1.0] - 2026-07-05

### Added

- **Distributable `graphvizjs` CLI.** `pnpm build:cli` compiles the headless `cli/` + `core/`
  to `dist-cli/` as a real Node-ESM binary with a `#!/usr/bin/env node` shebang; `bin.graphvizjs`
  now points at the compiled `dist-cli/cli/index.js` (previously raw TypeScript, runnable only via
  tsx) and `files: ["dist-cli"]` ships it in the package. The command is installable via `npm link`
  or the packed tarball on Windows/macOS/Linux. The rendering deps (`@resvg/resvg-js`, `canvas`,
  `@hpcc-js/wasm`, `jsdom`) stay as normal dependencies resolved at runtime — not bundled — which
  is what makes vector PDF export work in the compiled binary.

### Fixed

- **CLI `-` (stdin) input now works.** Reading DOT from stdin was advertised in the usage text and
  implemented in `readInput`, but the argument parser rejected a bare `-` as an unknown flag, making
  the feature unreachable. The parser now treats `-` as the input marker.
- **`graphvizjs --version` is layout-independent.** It reads the version from the nearest ancestor
  `package.json` instead of a fixed relative path, so it is correct whether run from source (tsx) or
  the compiled binary, where the depth to `package.json` differs.
- **Dependency-graph tool resolves TS-ESM `.js` import specifiers.** The compiled-CLI work added
  explicit `.js` extensions to relative imports in `cli/` and `core/`; the `pnpm graph` resolver now
  maps a `.js` specifier to its `.ts` source, restoring the `cli → core` edge in the report.

## [2.0.1] - 2026-07-05

### Security

- Tightened the renderer Content-Security-Policy `script-src` to `'self'`, removing
  `'unsafe-eval'` and `'wasm-unsafe-eval'`. Those were only required by the in-renderer
  Graphviz/PDF libraries that moved to the headless core in v2.0.0; the renderer bundle now
  contains no `new Function`, `eval`, or `WebAssembly`.

### Changed

- The main process now logs a Graphviz pre-initialization failure instead of raising an
  unhandled promise rejection (the engine still re-initializes on the first render/export call).

## [2.0.0] - 2026-07-04

### Changed

- **Re-architected around a headless core.** All diagram rendering and SVG / PNG /
  PDF export now run in a Node-only `core/` used by the Electron main process.
  The renderer contains zero Graphviz — it drives the live preview, linting, and
  export over IPC. Behavior is unchanged for GUI users, and the renderer bundle
  no longer ships the Graphviz WebAssembly module.

### Added

- **`graphvizjs` CLI.** `graphvizjs render <input.dot> -o <output>` with
  `--engine`, `--format` (svg/png/pdf), `--scale`, `--pdf-page`, and
  `--pdf-orientation`, plus stdin via `-`. The GUI and CLI share the same
  render/export core.

### Fixed

- Image/PDF export now uses the tab's selected layout engine, matching the live
  preview. Previously export always rendered with the default `dot` engine
  regardless of the chosen engine.

### Added

- Native application menu (File / Edit / View / Help, plus the macOS app menu)
  replacing the default Electron menu. Menu items mirror the toolbar actions —
  New / Open / Save / Save As, Export (PNG/PNG×2/SVG/PDF), Open Recent, Find,
  Format, Undo / Redo, a Layout Engine submenu, editor Zoom, Help, and About /
  View Source. Existing keyboard shortcuts are unchanged: duplicated
  accelerators are shown as labels only, so nothing double-fires.

## [1.3.0] - 2026-07-03

### Added

- Recent files: a toolbar **Recent** menu lists recently opened and saved
  diagrams (most-recent-first, up to 10); pick one to reopen it, or focus it if
  it's already open. Files that have since been deleted are pruned on use.
- **Save As** (Ctrl+Shift+S): save the current diagram to a newly chosen path,
  even when the tab already has one.
- Silent session restore: on launch the app reopens the tabs you had open —
  file paths, unsaved edits, per-tab layout engine, and the active tab — with no
  prompt. This replaces the old crash-recovery dialog; a pre-1.3.0 draft is
  migrated into the session once on first launch.
- Per-document layout engine: each tab remembers its own dot/neato/fdp/… engine,
  and the selector follows the active tab across switching, closing, and new tabs.
- External-change reload: when a file open in the app is changed on disk by
  another program, a tab with no unsaved edits reloads automatically, while a tab
  with unsaved edits prompts before discarding your changes.

## [1.2.0] - 2026-07-03

### Added

- DOT-aware autocomplete with snippets: keyword, attribute-name, and
  attribute-value (enum/color) completions, plus subgraph/node/edge snippet
  templates (Ctrl+Space or type to trigger).
- Find & replace: a themed search panel (Ctrl+F / Ctrl+H, F3 to cycle) plus a
  toolbar Find button.
- Format document: reindents by brace depth and normalizes spacing without
  touching string/HTML-label/comment content (toolbar Format button or
  Shift+Alt+F). Idempotent and fail-safe on unbalanced input.
- Richer linting: fast local diagnostics for unbalanced delimiters, unknown
  attribute names, and attribute entries missing a value — alongside the
  existing Graphviz engine validation.

## [1.1.0] - 2026-07-02

### Added - PDF Export

- **Export as PDF** joins SVG / PNG / PNG@2x in the export menu. Output is a **vector** PDF converted from the rendered diagram SVG via `svg2pdf.js` + `jsPDF` (the `@hpcc-js/wasm` Graphviz build cannot emit PDF directly).
- **Export-time options dialog**: choose **Fit page to diagram** (default — the page equals the diagram bounds) or **Standard page** (Letter/A4 with Auto/Portrait/Landscape orientation, diagram scaled-to-fit and centered on a white background).

## [1.0.0] - 2026-07-02

### Changed - Desktop Shell: Tauri → Electron Migration

- **Electron replaces Tauri** as the desktop shell. The app now runs as a standard Node/Chromium Electron application with no Rust toolchain dependency.
- **`src-tauri/` removed** — all Rust source, Cargo files, Tauri configuration, and `@tauri-apps/*` npm packages are gone.
- **New `electron/` directory** — `main.ts` (BrowserWindow, IPC handlers, native dialog + fs calls), `preload.ts` (context-bridge exposing `window.graphvizApi`).
- **New `src/platform/` abstraction** — `PlatformStore` interface + `ElectronStore` implementation using `electron-store`; renderer code calls `window.graphvizApi` and never imports Node APIs directly.
- **Persistence** uses `electron-store` (JSON file in the OS user-data directory). **Prior Tauri-store user data (window bounds, autosave drafts, settings) does not carry over automatically** — the app starts with default settings on first launch after migration.
- **`electron-builder.yml`** added for **Windows-only** packaging (NSIS `.exe`). Output goes to `release/`. CI runs on `windows-latest` (native Electron e2e).
- **`electron` moved to `devDependencies`** — electron-builder bundles the runtime into the installer; keeping it in `dependencies` would double the installed size.
- **CI workflow updated** — Rust/Cargo steps removed; workflow now runs `pnpm install → pnpm lint → pnpm typecheck → pnpm test:coverage → pnpm build → E2E (xvfb-run)`.
- E2E tests (51 passing) run against the `file://` production build inside a real Electron window, validating WASM loading under `file://` protocol.
- Dependabot `glib`/`rand` alerts (sourced from Tauri's Rust dependencies) are expected to close automatically after this branch merges and Dependabot rescans.

### Added - Phase 3: Feature Enhancements

#### DOT Syntax Validation/Linting (Sprint 4) - 48 tests
- Real-time DOT syntax validation with inline error markers in the editor
- validateDot() function in graphviz.ts for error-only validation without rendering
- Error message parsing with regex patterns to extract line/column numbers from Graphviz errors
- CodeMirror lint integration via createDotLinter() in src/editor/linting.ts
- Red squiggly underlines under syntax errors with precise position mapping
- Lint gutter with error markers (red dots) for quick error identification
- Hover tooltips showing detailed error messages
- Validation uses the currently selected layout engine (same as preview)
- Independent 500ms debounce for validation (separate from 300ms render debounce)
- Each tab validates independently with its own linter instance
- CSS styling for lint UI: gutter icons, squiggles, and tooltip panels
- Unit tests for validateDot (30 tests) covering error parsing and edge cases
- Unit tests for createDotLinter (18 tests) covering CodeMirror integration

#### Multiple Tabs / Documents (Sprint 3) - 48 tests
- Tabbed interface supporting up to 10 simultaneous open documents
- TabManager class: pure state container managing tab lifecycle (create, close, switch, navigate)
- Tab bar UI with filename display, dirty indicator, close button, and new tab button
- Each tab has independent state: content, file path, dirty flag, save timestamp, editor instance
- Each tab gets its own CodeMirror EditorView (hidden via display:none when inactive) to preserve undo history
- Keyboard shortcuts: Ctrl+T (new tab), Ctrl+W (close tab), Ctrl+Tab/Ctrl+Shift+Tab (cycle tabs)
- Multi-tab autosave: all tab drafts saved as serialized object under 'tabDrafts' store key
- Multi-tab recovery: restores all tabs from previous session with legacy format fallback
- Opening files and examples always create new tabs (removed shouldReplace pattern)
- Toolbar actions (save, export) operate on active tab via getEditor() accessor
- Tab bar styled with dark/light theme support, horizontal scroll overflow
- Unit tests for TabManager (33 tests) and tab-bar component (15 tests)
- Updated existing toolbar tests for new multi-tab API signatures

#### Auto-Save / Recovery (Sprint 2) - 21 tests
- Periodic autosave of editor drafts every 30 seconds (only when content changed)
- Startup recovery check with user prompt to restore or discard unsaved work
- Stale draft cleanup (drafts older than 7 days auto-removed)
- Draft cleared on manual save to prevent false recovery prompts
- Status bar shows brief "Draft saved" indicator after autosave
- Unit tests for autosave manager (10 tests) and recovery module (11 tests)

#### Layout Engine Selector (Sprint 1) - 8 tests
- Toolbar dropdown to switch between all 8 Graphviz layout engines
- layout-engine.ts: Setup and current engine retrieval functions
- render.ts: Updated to accept and use selected layout engine
- Styled dropdown matching toolbar aesthetic
- Unit tests for layout engine handler (100% coverage)

### Added - Phase 2: Testing Infrastructure

#### Test Infrastructure (Sprint 1)
- Vitest test framework with happy-dom environment
- Coverage reporting with v8 provider (text, HTML, LCOV)
- Comprehensive mocks for Tauri APIs (dialog, fs, store, window)
- Mock for @hpcc-js/wasm Graphviz with configurable responses
- Test scripts: `pnpm test`, `pnpm test:watch`, `pnpm test:coverage`

#### Core Rendering Tests (Sprint 2) - 41 tests
- graphviz.test.ts: Initialization, singleton pattern, rendering, error handling (100% coverage)
- render.test.ts: Scheduler, callbacks, debounce, error display (95% coverage)
- language.test.ts: DOT syntax, keywords, operators, comments, strings (87% coverage)

#### Utility and Zoom Tests (Sprint 3) - 27 tests
- debounce.test.ts: Timing behavior with fake timers (100% coverage)
- editor/zoom.test.ts: Zoom controller, bounds, keymap (85% coverage)
- preview/zoom.test.ts: Zoom controls, wheel zoom, display formatting (76% coverage)

#### Toolbar Tests (Sprint 4) - 88 tests
- new-diagram.test.ts: Click handler, content replacement, callbacks (100% coverage)
- open-diagram.test.ts: File dialog, content loading, path handling (78% coverage)
- save-diagram.test.ts: Save dialog, file writing, path handling (93% coverage)
- export-diagram.test.ts: SVG export, PNG export, base name inference (59% coverage)
- actions.test.ts: Toolbar setup, confirm dialogs (66% coverage)
- examples-menu.test.ts: Menu rendering, toggle, item selection (96% coverage)
- export-menu.test.ts: Menu toggle, keyboard navigation, format selection (95% coverage)
- shortcuts.test.ts: Event listeners, key combinations (93% coverage)

#### UI Component Tests (Sprint 5) - 35 tests
- dialog.test.ts: Setup, keyboard shortcuts, dialog content, close handlers (86% coverage)
- state.test.ts: Load/save/apply window state, persistence setup (92% coverage)
- resize.test.ts: Drag handlers, constraints, reset (95% coverage)
- theme.test.ts: Extension structure, syntax highlighting (100% coverage)

#### Coverage Summary
- Total: 310 unit tests (196 from Phase 2 + 114 from Phase 3)
- Overall coverage: 85%
- Coverage thresholds enforced: 80% lines/functions/statements, 70% branches

#### E2E Test Infrastructure (Sprint 6)
- Playwright test framework with Chromium
- playwright.config.ts configured for Vite dev server
- E2E helpers with common utilities (waitForAppReady, selectors, etc.)
- Test scripts: `pnpm test:e2e`, `pnpm test:e2e:headed`, `pnpm test:e2e:debug`

#### E2E Feature Tests (Sprints 6-7) - 50 tests
- app.spec.ts: App launch, toolbar buttons (12 tests)
- rendering.spec.ts: DOT rendering, preview zoom, layout engines (6 tests)
- file-operations.spec.ts: New, open, save, dirty state (6 tests)
- export.spec.ts: Export menu, format options, keyboard nav (9 tests)
- examples.spec.ts: Examples menu, selection, loading (7 tests)
- keyboard-shortcuts.spec.ts: File shortcuts, editor zoom, help (10 tests)
- Note: E2E tests timeout on app initialization - need selector/timing adjustments

#### CI/CD (Sprint 8)
- GitHub Actions workflow for unit tests (`.github/workflows/test.yml`)
- Runs linting, type checking, and unit tests with coverage on push/PR
- E2E tests excluded from CI (require full app runtime)

### Changed
- Updated README with Testing section and test commands
- Added coverage directory to biome.jsonc excludes
- Expanded ROADMAP with detailed future enhancement plans

## [1.0.0] - 2026-01-20

### Added - Phase 1: MermaidJS to GraphvizJS Conversion
- Converted MermaidJS Desktop Client to GraphvizJS
- Replaced Mermaid.js with @hpcc-js/wasm Graphviz WASM rendering
- Implemented DOT language syntax highlighting for CodeMirror
- Support for all Graphviz layout engines (dot, neato, fdp, sfdp, circo, twopi, osage, patchwork)
- Built-in DOT diagram examples (directed graphs, undirected, clusters, records, etc.)
- SVG and PNG export with automatic scaling
- Editor zoom controls with keyboard shortcuts
- Preview zoom with mouse wheel and toolbar controls
- Help dialog with keyboard shortcuts reference
- Window state persistence across sessions
- Resizable workspace panes
