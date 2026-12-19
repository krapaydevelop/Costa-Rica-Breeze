# INCIDENT_CRB-001 — Production data touched by test run

**Date:** 2026-12-19 (Africa/Kampala)  
**Status:** Incident containment closed. The enquiry status is valid and was left unchanged. Isolated test-environment provisioning is tracked separately.

## Summary

An interrupted `npm test` run used `.env.local`, which points to the production Supabase project. The run was stopped after it became clear that tests were touching remote data. No further test commands were run. Four sessions recorded in `.test-tokens.json` were identified as test accounts and individually revoked. No users were deleted.

## Session containment

Each access token was decoded in memory to identify its user and session, then the targeted session was revoked through the Supabase Auth Admin API. Token values, refresh tokens, and email addresses are intentionally omitted.

| User ID | Session ID | Profile role | Classification | Revoked |
|---|---|---|---|---|
| `5077d417-47d6-4f17-9ef4-5390169a5833` | `7133814f-ef7b-42b1-bc9f-7378daa210c7` | `department_staff` | Test account | Yes |
| `cbfe4920-5483-4085-bbb4-7f058b30e120` | `45a3580d-1210-4b64-acb9-9e9281c43ec7` | `department_staff` | Test account | Yes |
| `bcf941c8-d23e-49ba-8b5a-d206408e2201` | `031f54e7-e134-4988-a8af-7efb223d85cf` | `super_admin` | Test account | Yes |
| `d5e236b1-ab77-4256-aabf-c5ae1ce6880d` | `da7bfd28-077f-47cb-a9c0-37537f1cfe8a` | `manager` | Test account | Yes |

All four Admin API calls returned success. Users remain in Auth; only their identified sessions were revoked.

## Read-only record review

Searched `bookings` and `enquiries` for `updated_at >= 2026-12-19 15:00` and `< 15:30` Kampala time (UTC 12:00–12:30).

| Table | Record ID | Current status | Updated (Kampala) | Finding |
|---|---|---|---|---|
| `bookings` | `4c84a0be-13d3-4948-aba2-352ae8c4f94e` | `Contacted` | 15:03:33 | Matches the known RLS test booking fixture. It was created before this run. |
| `enquiries` | `c35c8b42-a28c-482d-9297-f90b21af7ff0` | `Open` | 15:03:37 | Does not match the known test fixture and was created before this run; treat as a pre-existing, likely genuine enquiry. |

The `enquiries.status` check constraint allows `New`, `Open`, `Contacted`, `Resolved`, and `Closed`; `Open` is valid. The `audit_logs` query returned no entries for either record in this interval, so the enquiry's prior status remains unknown. No attempt was made to restore or otherwise modify either record. **Owner manual review pending:** the enquiry currently remains `Open`; review its status manually when convenient, without inferring its former value.

## Credential and environment checks

- `.env.local` is ignored by Git (`.gitignore` rule `.env*`).
- `git log --all --full-history -- .env.local` returned no commits; `.env.local` was not found in Git history.
- The local `.env.local` Supabase URL matched the production project, and a service-role key was present. Secret values were not copied into this report or output.
- Docker was unavailable (`docker` command not found).
- Supabase CLI was unavailable (`supabase` command not found). Local Supabase was not set up; that step was not approved.
- Vercel CLI was available and authenticated as `bookingfarxiyafiska-1023`; no Vercel action was taken for this incident.

## Remaining containment item

`.test-tokens.json` still exists locally. Deleting it with the exact-path cleanup command was blocked by the execution policy. No alternate deletion method was attempted. The four sessions represented by the file have been revoked. The file contains credential material and should be removed by the owner using the normal local file manager or an approved cleanup path.

## Actions taken / not taken

- **Done:** Identified the four recorded test users and revoked only their sessions.
- **Done:** Read-only booking/enquiry and audit-log review for the specified time window.
- **Done:** Checked Git history/ignore status for `.env.local` and checked Docker/Supabase CLI availability.
- **Not done:** User deletion, record restoration or other record mutation, additional tests, local Supabase setup, commit, push, or deployment.

## Follow-up status

- **Enquiry:** Read-only recheck on 2026-12-19 confirmed status `Open`, valid under the database check constraint. No correction was needed; record remains unchanged.
- **Test guard:** Implemented in `tests/global-setup.ts`; it hard-fails on the production project ref and also refuses to run unless `CRB_TEST_ENVIRONMENT=isolated` is configured. Database test execution remains blocked until an isolated Supabase URL and credentials are configured.
- **Guard verification:** The database-free guard unit test passed all 3 cases: production ref rejected, isolated staging ref accepted, and missing isolation flag rejected. The full database suite was not run.
- **RLS fixture safety:** Booking and enquiry update tests now insert their own fixture, update only that fixture, and delete it in `finally`. Token files now use an OS temp path and global teardown removes them.
- **Supabase branching:** No `SUPABASE_ACCESS_TOKEN` was found in process, user, machine, or `.env.local` configuration. The Management API could not be queried, so project plan and branch availability remain unknown.
- **Staging credentials:** `.env.test` remains ignored and absent from Git history, but currently contains only `CRB_TEST_ENVIRONMENT=blocked`; it does not contain a staging URL or keys. No staging database operation was attempted.
- **Preview:** Staging snapshot `0536835c8f5a87300d7e82483439b4cf7b14f33a` was deployed to [Vercel Preview](https://costa-rica-breeze-2pajmzruu-krapay.vercel.app). The build completed and includes `/admin/crm`. The route currently returns HTTP 500 because Preview has no `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY`; Vercel runtime logs confirmed the missing settings. The guard is present in the deployed source but has not been executed because test runs remain prohibited until an isolated database is configured.
