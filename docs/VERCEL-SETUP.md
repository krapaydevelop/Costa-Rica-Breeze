# Vercel agent setup — 24 December 2026

The requested [Vercel agent setup playbook](https://vercel.com/get-started.mdteam=krapay) was fetched and followed as far as this Codex workspace supports it.

## Verified setup

- Vercel CLI 68.0.0 is installed and authenticated.
- The `costa-rica-breeze` project is linked to the `krapay` team, uses Next.js, and targets Node.js 22.x.
- Vercel Production environment variable names were inspected without copying values. The four expected names are present: `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SITE_URL`.
- The production branch is `main`; deployments from `full-run-phases-3-to-10` are previews.

## Agent integration limits

- `vercel setup plugin` could not inspect Codex plugins because the Codex CLI is not installed in this machine context. It also reported that its other detected editor integrations require confirmation and are not this active Codex session.
- The guide's standalone skills fallback was attempted. Its security audit blocked the entire pack because `vercel-optimize` and `writing-guidelines` had critical findings. The audit bypass was not used, and no skill pack was installed.
- A Vercel MCP connector is exposed in this workspace, but the project team request returned 403. The connector's team-authorization call returned 404 for the known team ID, so no consent link was issued. Project deployment and inspection remain available through the authenticated CLI.

## Hobby cron schedule

Vercel rejected the previous every-minute WhatsApp outbox schedule because this project is on the Hobby plan, which permits only one cron run per day. The route now runs at 03:00 UTC (06:00 Kampala time) and keeps its bearer-secret check. New lead messages still attempt immediate delivery; the scheduled job is a retry sweep for queued messages. Upgrade the Vercel plan before restoring a more frequent retry cadence.

## Result

The project was set up and deployed to production through the verified local CLI; see `docs/DEPLOYMENT-RECORD-2026-12-24.md`. Shared Vercel MCP and plugin setup remain unavailable in this workspace and are not required for the live site.
