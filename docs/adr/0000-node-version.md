# ADR 0000 — Node.js version

**Status:** accepted · **Phase:** 0/1

## Context

The spec requires Node 20+. The development machine currently runs Node v24.22.0. Next.js 14/15 and `@supabase/ssr` are tested against Node 20 LTS. Pinning to a single LTS avoids "works on my machine" drift and keeps the Vercel runtime predictable.

## Decision

- Recommended runtime: **Node 20 LTS** (`.nvmrc` = `20`).
- `package.json` `engines.node`: `">=20.0.0"`. (Allows 24 for local dev; CI and Vercel build on 20.)
- `.nvmrc` value `20` is the source of truth for local development; Vercel project setting mirrors it.
- Do not use Node 24-only APIs anywhere in the codebase.

## Consequences

Developers on 24 can run locally without switching; production builds on 20. If a dependency requires 22+, revisit in a follow-up ADR.

## Testing

`node -v` reported in the evidence pack; `npm run build` succeeds on Node 20 in CI.
