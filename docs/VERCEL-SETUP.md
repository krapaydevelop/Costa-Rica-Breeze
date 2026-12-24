# Vercel agent setup — 24 December 2026

The requested [Vercel agent setup playbook](https://vercel.com/get-started.md?team=krapay) was fetched and followed as far as this Codex workspace supports it.

## Verified setup

- Vercel CLI 68.0.0 is installed and authenticated.
- The `costa-rica-breeze` project is linked to the `krapay` team, uses Next.js, and targets Node.js 22.x.
- Vercel Production environment variable names were inspected without copying values. The four expected names are present: `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SITE_URL`.
- The production branch is `main`; deployments from `full-run-phases-3-to-10` are previews.

## Agent integration limits

- `vercel setup plugin` could not inspect Codex plugins because the Codex CLI is not installed in this machine context. It also reported that its other detected editor integrations require confirmation and are not this active Codex session.
- The guide's standalone skills fallback was attempted. Its security audit blocked the entire pack because `vercel-optimize` and `writing-guidelines` had critical findings. The audit bypass was not used, and no skill pack was installed.
- A Vercel MCP connector is exposed in this workspace, but the project team request returned 403. The connector's team-authorization call returned 404 for the known team ID, so no consent link was issued. Project deployment and inspection remain available through the authenticated CLI.

## Result

Project setup and production deployment can proceed through the verified local CLI. Shared Vercel MCP and plugin setup are not complete in this workspace; a separate Codex CLI install/login or team-level connector authorization would be needed to complete those agent-wide features.
