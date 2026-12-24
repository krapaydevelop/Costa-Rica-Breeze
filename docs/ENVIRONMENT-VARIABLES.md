# Environment variables

Copy `.env.example` to a local environment file for development. Never put a real service role key in `.env.example` or commit it.

| Variable | Use | Secret handling |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Public configuration |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase browser/server client key | Public by design; rely on Supabase RLS for access control |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only privileged Supabase operations | Secret; keep only in protected deployment environment |
| `NEXT_PUBLIC_SITE_URL` | Canonical site base URL | Public configuration |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics identifier | Optional, currently unset |
| `NEXT_PUBLIC_GTM_ID` | Optional Google Tag Manager identifier | Optional, currently unset |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Google verification token | Public verification metadata |

The Vercel Production environment contains the three Supabase variables and `NEXT_PUBLIC_SITE_URL`. Variable values were not copied into this document. The browser-visible Supabase values are public configuration; the service role key is protected as a secret.
