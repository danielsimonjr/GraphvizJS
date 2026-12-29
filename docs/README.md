# Documentation index

One line per document. Active documents first, archived documents last.

## Active

- [planning/ROADMAP.md](planning/ROADMAP.md) — what has shipped and what is on the backlog.
- [architecture/](architecture/) — OVERVIEW, ARCHITECTURE, COMPONENTS, DATAFLOW, API, plus the
  generated graph, inventory, unused-symbol and duplicate-symbol reports.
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
