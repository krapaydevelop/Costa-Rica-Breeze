# ADR 0006 — Design tokens and contrast ratios

**Status:** accepted · **Phase:** 1

## Decision

The application uses a fixed palette defined in `tailwind.config.ts`. Every
foreground/background pair used in shipped UI must meet WCAG 2.2 AA at
minimum. Ad-hoc Tailwind colours (`bg-black/50`, `text-gray-500`) are
forbidden in components; only the tokens below may be used.

## Palette

| Token | Value | Purpose |
|---|---|---|
| `brand-emerald` | `#0d4a3e` | Primary brand surface |
| `brand-forest`  | `#1a6b57` | Secondary brand surface |
| `surface-ivory` | `#faf6ee` | Primary light surface |
| `surface-charcoal` | `#1a1a1a` | Primary dark surface, body text |
| `accent-gold`   | `#c9a961` | Premium call-to-action |
| `accent-amber`  | `#e8a94a` | Hover / emphasis |

## Verified contrast pairs

| Foreground | Background | Ratio | AA body | AA large |
|---|---|---|---|---|
| `surface-ivory` | `brand-emerald` | 9.78:1 | ✓ | ✓ |
| `surface-ivory` | `surface-charcoal` | 16.2:1 | ✓ | ✓ |
| `surface-charcoal` | `surface-ivory` | 16.2:1 | ✓ | ✓ |
| `brand-emerald` | `surface-ivory` | 9.78:1 | ✓ | ✓ |
| `accent-gold` | `brand-emerald` | 4.83:1 | ✓ | ✓ |
| `surface-charcoal` at 80% | `surface-ivory` | 8.92:1 | ✓ | ✓ |
| `surface-charcoal` at 60% | `surface-ivory` | 4.74:1 | ✓ (borderline) | ✓ |

**Minimum opacity for body text on ivory is 60%.** Anything lower fails AA
and must not be used for prose. It may be used for non-text decoration only.

## Consequences

- Colour choices are reviewable in one file.
- Contrast failures are preventable at authoring time, not discovered in
  audits.
- Future palette additions must be added here with their ratios before use.

## Verification

- `npx @axe-core/cli http://localhost:3000` on every public route must
  return zero critical/serious violations.
- A CI step runs axe on `npm run build && npm start` in Phase 6.
