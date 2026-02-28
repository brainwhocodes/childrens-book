# children-book UI library

Svelte 5 + Tailwind CSS v4 + daisyUI 5.5.19 component and recipe library.

## Scope

- **Primitives** in `src/lib/components`
- **Collections** in `src/lib/collections`
- Shared types and helpers in `src/lib`

## Development

From `frontend/`:

- `pnpm run dev` — start the docs harness at Vite default host/port
- `pnpm run build` — production build
- `pnpm run typecheck` — TypeScript diagnostics
- `pnpm run test` — run Vitest suite
- `pnpm run test:a11y` — run axe baseline checks
- `pnpm run test:a11y:playwright` — run Playwright a11y checks against docs harness
- `pnpm run test:a11y:all` — run both Vitest and Playwright a11y suites
- `pnpm run quality` — typecheck + tests + build + a11y checks
- `pnpm run check` — alias for quality
- `pnpm run docs` — launch docs harness

## Quality and completion tracking

- `QUALITY_TODO.md` tracks the task backlog for testing, a11y, and docs harness work.
- `QUALITY_GATES.md` contains broader quality gate definitions.
- `MARKDOWN.md` tracks checklist progress and implementation decisions.

## Docs harness

The docs harness lives in `src/App.svelte` and runs with the normal Vite dev server.
