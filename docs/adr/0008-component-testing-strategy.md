# ADR 0008 — Component testing strategy

## Context

Phase 3 introduced render components (`MenuList`, `ServiceList`, `PackageList`, `EventGrid`, `GalleryGrid`, `PromotionList`, `FaqList`). Each returns `null` when given an empty array and renders at least one item's name when populated.

## Decision

Contract testing via pure function invocation. Components are called directly with props; the returned React element tree is inspected (e.g. `JSON.stringify(result).toContain(name)`). No DOM environment, no `@testing-library/react`, no `jsdom`/`happy-dom`.

JSX transform handled by esbuild's automatic runtime (`esbuild: { jsx: "automatic" }` in `vitest.config.ts`). No new dev dependencies.

## Consequences

- Rendered-output bugs (CSS, layout, interaction) are not caught in unit tests; they are Phase 6's concern via axe + Playwright.
- Tests remain fast (~2s for the whole suite) and dependency-light.
- Component contract (empty → null, populated → item name present) is verified for all seven components.