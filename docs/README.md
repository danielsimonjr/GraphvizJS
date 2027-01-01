# Documentation index

One line per document. Active documents first, archived documents last.

## Active

- [planning/ROADMAP.md](planning/ROADMAP.md) — what has shipped and what is on the backlog.
- [architecture/](architecture/) — OVERVIEW, ARCHITECTURE, COMPONENTS, DATAFLOW, API, plus the
  generated graph, inventory, [test imports](architecture/TEST_COVERAGE.md) and [package exports](architecture/package-export-surfaces.json).
  Run `bun run tools:deps` to refresh the reports.
- `superpowers/specs/` — design docs for new features. Create the folder with the first new
  spec. A spec moves to `archive/` when its feature ships.
- `superpowers/plans/` — implementation plans for new features. Create the folder with the first
  new plan. A plan moves to `archive/` when its feature ships.
- [../README.md](../README.md) — install, build, test, CLI, project structure.
- [../todo.md](../todo.md) — the working backlog.
- [../CHANGELOG.md](../CHANGELOG.md) — what landed, and why.
- [../AGENTS.md](../AGENTS.md) — repository rules for contributors and agents.

## Archive

[archive/](archive/) holds every completed plan, design spec and per-sprint task log. Each file
starts with an `Archived 2026-12-28` note that names the commit or pull request which delivered
it. Nothing in `archive/` is a live plan.

## Tooling docs

- [../tools/README.md](../tools/README.md) — the developer tools in `tools/`.

## Website

Run `bun install --frozen-lockfile` at the root of the repository.
Run `bun run build:site` to build the [website](https://danielsimonjr.com/GraphvizJS/).
Open `site/index.html` for the project page and `site/api/index.html` for the reference.
The generator reads the CLI help, exported core functions and Electron API from TypeScript source.
Run `bun run test test/tools/site.test.ts` to check both pages.

The [Site workflow](../.github/workflows/site.yml) runs on pushes to `master` and on manual requests for that branch.
The build job has read access. A separate job checks the pages and the editor assets.
The deployment job sends the artifact to GitHub Pages. A final job checks the three live pages.

The [editor](https://danielsimonjr.com/GraphvizJS/editor/) uses the same CodeMirror interface as Electron.
SciEngJS runs Graphviz in the browser. MathTS handles zoom steps and fourJS computes the SVG export dimensions.
MemoryJS indexes relations for the CLI and Electron. The browser uses maps with the same statistics algorithms because the MemoryJS package loads Node modules.

Run `bun run build:web` to build only the editor. Run `bunx playwright install chromium` and `bun run test:web` to test the build.
The test starts a local server at the Pages path, disconnects Chromium and checks rendering and export.
The service worker caches the editor files under its own scope. Close all editor windows to activate a new version.
