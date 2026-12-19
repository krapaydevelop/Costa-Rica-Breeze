# Isolated database tests

Database-backed Vitest suites are blocked until a dedicated Supabase project or branch is configured. Docker and the Supabase CLI are not installed in the current workspace, no Supabase Management API token is available to inspect branching, and the current ignored `.env.test` only marks the environment as blocked.

The production-URL guard has a separate database-free unit suite. Run it with `vitest run --config vitest.guard.config.ts`; it does not load the database global setup.

After an isolated database is provisioned, create an ignored `.env.test` file with:

```dotenv
CRB_TEST_ENVIRONMENT=isolated
NEXT_PUBLIC_SUPABASE_URL=https://<isolated-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<isolated-project-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<isolated-project-service-role-key>
TEST_USER_PASSWORD=<isolated-test-user-password>
```

Use only credentials and test users created for that isolated environment. `tests/global-setup.ts` refuses to sign in or write session tokens when the URL matches the production project or `CRB_TEST_ENVIRONMENT` is not `isolated`. Never copy production credentials into `.env.test`.

Session tokens are written to a workspace-specific file under the operating system temp directory with owner-only permissions, then removed by global teardown after the run.
