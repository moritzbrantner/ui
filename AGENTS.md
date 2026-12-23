# Agent Instructions

## Project Purpose

`@moritzbrantner/ui` is a publishable Bun/TypeScript React design-system package. It owns shared Tailwind 4 styles, theme metadata, primitive components, composed state-light components, Storybook coverage, and package-consumption checks for the wider `moritzbrantner` platform packages workspace.

Do not make `@moritzbrantner/tables`, `@moritzbrantner/charts`, or `@moritzbrantner/diagrams` depend on this package. Specialized visualization behavior and styling are owned by those repositories; `ui` may only provide optional consumer-side adapters or theme integration.

Keep product workflows, routing, auth/session state, backend contracts, settings/profile/admin screens, and other app-specific behavior in consuming app packages.

## Key Directories

- `src/components/`: reusable React components, component tests, and component stories. Public components should accept `className`, forward DOM props, use `data-slot`, and be exported from `src/index.ts`.
- `src/`: package entrypoints, theme metadata, hooks, helpers, and package-level tests.
- `registry.json`, `registry/default/registry.json`: shadcn-compatible registry catalog and dependency graph.
- `registry/default/lib/`, `registry/default/ui/`: committed, generated registry source. Update package source and run `bun run sync:registry`; do not edit these files directly.
- `styles.css`, `theme-scopes.css`, `zleek/`, `bobba/`, `atlas/`, `studio/`, `paper/`, `scholia/`, `pop/`, `pulse/`: published global styles and theme-specific CSS entrypoints.
- `.storybook/`: Storybook configuration and preview theme wiring.
- `scripts/`: local verification, package-contract, coverage, benchmark, and hygiene scripts.
- `visual/`: Playwright visual/layout checks. These start Storybook on port `6007`.
- `examples/consumer/`: minimal external-app package used to verify public package consumption.
- `bench/baselines/`: checked-in benchmark baselines. Update with `bun run bench:update` only when intentionally accepting benchmark changes.
- `.github/workflows/`: CI, Storybook Pages deploy, and package publish workflows.

## Commands

- Install dependencies: `bun install --frozen-lockfile`
- Start local development Storybook: `bun run dev`
- Fast tests: `bun run test`
- Type check: `bun run check-types`
- Static package checks: `bun run lint`
- Format files: `bun run format`
- Check formatting without mutation: `bun run format:check`
- Production package build: `bun run build`
- Full local verification: `bun run verify`
- CI/release confidence contract: `bun run verify:release`
- Package dry run: `bun run pack:dry`
- Consumer example verification: `bun run verify:consumer`
- Git distribution commit, dry run (build, pack, commit `dist/ui` locally, scratch install without scripts, every export resolves): `bun run dist:git`
- Legacy git-pin install proof (clean clone of `HEAD` builds via `prepare`): `bun run verify:git-install`
- Visual tests only: `bun run test:visual`
- Storybook build: `bun run build-storybook`
- Synchronize shadcn registry source: `bun run sync:registry`
- Validate and build the registry: `bun run verify:registry`
- Build static registry JSON: `bun run build:registry`
- Repo hygiene report: `bun run check:hygiene`
- Design-drift report (raw colors, arbitrary values, token usage, theme coverage): `bun run report:design-drift`; its blocking rule runs in `bun run lint`

Before running visual tests locally for the first time, install the Chromium browser with `bunx playwright install chromium`. CI uses `bunx playwright install --with-deps chromium`.

## Release Flow

Consumers pin an exact commit of the `dist/ui` branch (`github:moritzbrantner/ui#<dist commit>`). The `Package distribution` workflow (`.github/workflows/package-dist.yml`, `scripts/publish-git-dist.ts`) publishes the packed package there as a fast-forward commit after every push to `main`, with an install-inert manifest (no lifecycle scripts, no devDependencies), after proving it installs without scripts and every export resolves; pull requests only dry-run. Never push to `dist/*` by hand. Disable Renovate digest updates for dist-pinned packages. Legacy source-commit pins (`git+https://github.com/moritzbrantner/ui.git#<sha>` in `trustedDependencies`) still build through `prepare` (`scripts/prepare-git-install.ts`), which does nothing in a normal checkout. Installing this repository needs no GitHub Packages token.

npm publishing is retired: there is no publish workflow or publish script, and no npm token. Do not publish to npm; versions already there stay as they are.

Before merging a release-relevant change (version bump, public API change), run `bun run verify:release` and inspect `bun pm pack --dry-run --ignore-scripts` output through `bun run pack:dry`.

## Do Not Edit Manually

- `node_modules/`, `.bun/`, `.cache/`, `.turbo/`, `.vite/`
- `dist/`
- `coverage/`
- `playwright-report/`
- `test-results/`
- `storybook-static/`
- `public/r/`
- `*.tgz`
- `bun.lock` except through Bun dependency/install operations
- `examples/consumer/bun.lock` except through Bun operations inside `examples/consumer/`

Do not hand-edit generated package output in `dist/`; change source files and run `bun run build`.
Do not hand-edit generated source under `registry/default/lib/`, `registry/default/styles/`, or `registry/default/ui/`; change the mapped package source and run `bun run sync:registry`.

## Generated And Expensive Artifacts

- `dist/` is generated by `bun run build`.
- `coverage/` is generated by `bun run test:coverage`.
- `storybook-static/` is generated by `bun run build-storybook`.
- `playwright-report/` and `test-results/` are generated by Playwright.
- `bun run verify:release` is expensive: it type-checks, runs package checks, unit tests, build, package tests, Storybook tests, coverage, visual tests, consumer build, build-size checks, benchmarks, and a Bun package dry run.
- `bun run test:visual` starts Storybook and is slower than unit tests.

## Search And Orientation

- Prefer `rg --files` to list files and `rg "<pattern>"` for text search.
- Use focused reads such as `sed -n '1,220p' <file>` after search results.
- Use `git status --short --branch` before edits and before final reporting.
- When semantic search is available, use `semble search "<query>"` from the repo root, or the Semble MCP search tool with `repo: "."`.

## Design for reuse from the start

Build reusable solutions by default, even when the request names only one example. Before implementing, identify the underlying problem and a materially different next use case. Design the first implementation so both use the same entry point, core logic and validation. Reuse existing tools and contracts. Keep case-specific choices in data, configuration or small, replaceable strategies. Adding a related case should not require copying the workflow or rebuilding its foundations.

Exercise the shared path on both cases where feasible, document how to extend it and state any unverified limits. Avoid speculative frameworks. Only deliver a one-off, proof of concept or minimal prototype when the owner explicitly requests that scope.

## Shared conventions

`conventions.json` selects this repository's modules from
[`coding-agent-conventions`](https://github.com/moritzbrantner/coding-agent-conventions).
No copy is kept here: read the current rules that cover your change at the source,
or list them with `coding-tooling conventions resolve`. This file wins where they
conflict.
