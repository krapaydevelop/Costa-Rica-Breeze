---
name: reconcile-vercel-production
description: "Reconcile repository history and deploy a clean, verified Production release to Vercel without secret or infrastructure mutations"
disable-model-invocation: true
argument-hint: "Provide deployed URL, deployed SHA, and production alias"
---
# Reconcile Vercel Production

Execute a careful repository and Vercel reconciliation for this workspace. Treat commands that mutate repository history, dependencies, environment variables, domains, protection, DNS, or Vercel project settings as controlled by this prompt.

## Required inputs

- **Vercel project:** `costa-rica-breeze`
- **Team:** `krapay`
- **Repository:** `krapaydevelop/Costa-Rica-Breeze`
- **Branch:** `main`
- **Production alias:** `https://costa-rica-breeze.vercel.app`
- **Latest deployed URL:** Use `${input:deployedUrl}` if supplied; otherwise inspect the latest Production deployment.
- **Deployed SHA:** Use `${input:deployedSha}` if supplied; otherwise obtain it from `vercel inspect`.
- **Public routes:** `/`, `/privacy`, `/restaurant`, `/events`, `/bar-nightclub`, `/car-wash`, `/salon-barbershop`, `/sauna-steam`

Ask for the inputs only if they cannot be obtained safely from the repository or the Vercel CLI.

## Safety rules

Never execute any of the following:

- `git reset --hard`, `git clean -fd`, `git checkout -- .`, force-push, rebase, or reset
- `vercel env add/rm`, `vercel promote`, `vercel rollback`, `vercel project`, or `vercel domains`
- Reading, printing, logging, transmitting, or accepting secret values
- Setting `NODE_TLS_REJECT_UNAUTHORIZED`
- DNS, registrar, deSEC, DS, custom-domain, or protection-setting changes
- Committing or deleting `src/app/(website)/events/Image 1.png`
- Adding test keys or `VERCEL_OIDC_TOKEN` to Production

Stop and report raw evidence for: divergent history, a failed gate, a client-side `SUPABASE_SERVICE_ROLE_KEY` import, persistent `gitDirty=1` after redeploy, or a route that is non-200 or degraded after environment entry.

## Procedure

### 1. Reconcile history

Run read-only Git and Vercel checks:

```powershell
git fetch origin --prune
git status --porcelain=v1
git rev-parse HEAD
git rev-parse origin/main
git log --oneline --all -20
git branch -a --contains <deployedSha>
git merge-base --is-ancestor <deployedSha> HEAD; echo "ancestor-of-HEAD=$LASTEXITCODE"
git merge-base --is-ancestor HEAD <deployedSha>; echo "HEAD-ancestor-of-deployed=$LASTEXITCODE"
```

Classify the deployed SHA as one of: **ahead of local HEAD**, **behind local HEAD**, **divergent**, or **not present in fetched refs**. Do not pull, push, rebase, or reset in this step.

### 2. Explain deployment provenance

Use:

```powershell
vercel inspect <latest-deployed-url> --json
```

Capture only `meta.gitDirty`, `meta.gitCommitAuthorLogin`, `meta.gitCommitMessage`, `meta.githubCommitSha`, and `meta.gitCommitRef`.

Determine whether the deployment came from a dirty CLI deploy or a Git-linked push. State that `gitDirty=1` has no clean reproducible provenance and requires a clean-commit redeploy.

### 3. Verify route status and content

Fetch and inspect the HTML body for every public route. Check for genuine title/content, Next.js or application error boundaries, and Supabase or missing-environment failure text.

```powershell
$base = 'https://costa-rica-breeze.vercel.app'
'/','/privacy','/restaurant','/events','/bar-nightclub','/car-wash','/salon-barbershop','/sauna-steam' |
  ForEach-Object {
    $html = curl.exe -s "$base$_"
    "$_ = len=" + $html.Length +
      " title=" + ($html -match '<title>') +
      " errBoundary=" + ($html -match 'Application error|Unhandled Runtime Error|Internal Server Error') +
      " supabaseErr=" + ($html -match 'supabase|SUPABASE|Missing.*environment')
  }
```

Search the route and data-access code for direct Supabase usage:

```powershell
Select-String -Path 'src\**\*.ts','src\**\*.tsx','app\**\*.ts','app\**\*.tsx' `
  -Pattern 'createClient|SUPABASE|NEXT_PUBLIC_SUPABASE' -SimpleMatch
```

Do not accept HTTP 200 alone as evidence of genuine content. Report genuine versus degraded/fallback per route.

### 4. Classify environment keys by names only

Expected Production keys:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_BOOTSTRAP_EMAIL` only if referenced at build or runtime

Excluded from Production:

- `TEST_USER_PASSWORD`
- `TEST_USERS_ALLOWED`
- `VERCEL_OIDC_TOKEN`

Those test keys belong only in Preview or Development. `VERCEL_OIDC_TOKEN` must remain Vercel-managed.

Verify service-role usage:

```powershell
Select-String -Path 'src\**\*.ts','src\**\*.tsx','app\**\*.ts','app\**\*.tsx' `
  -Pattern 'SERVICE_ROLE_KEY'
```

Confirm every hit is server-only. Stop if any client component imports or exposes `SUPABASE_SERVICE_ROLE_KEY` or if `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` exists.

Produce separate owner checklists for Production and Preview. Do not enter values or prompt for secrets.

### 5. Complete repository hygiene

Preserve all unrelated staged or modified files exactly as found. Make only the hygiene changes authorized below:

```powershell
git restore --staged playwright-report/index.html
```

Append these entries to `.gitignore` only if missing:

```text
playwright-report/
test-results/
```

Move `src/app/(website)/events/Image 1.png` to the user's Windows Desktop. Do not delete it and do not commit it.

Stage only `.gitignore`. If there are no other authorized changes, commit:

```text
chore: ignore Playwright artifacts; move unused screenshot out of repo
```

### 6. Run regression gates before commit

Run each gate in order and stop on the first failure:

```powershell
npm ci
npm test
npm run build
npx playwright test tests/e2e/responsive.spec.ts
```

Expected evidence: unit tests `185/185`, build `44/44`, Playwright `14/14`. Confirm `NODE_TLS_REJECT_UNAUTHORIZED` is absent throughout without setting or exporting it.

If a gate fails, print the raw error and stop. Do not workaround or modify dependencies to hide the failure.

### 7. Commit and push

Only after all gates pass:

```powershell
git add .gitignore
git diff --cached -- .gitignore
git commit -m "chore: ignore Playwright artifacts; move unused screenshot out of repo"
git push origin main
git rev-parse HEAD
git rev-parse origin/main
```

Confirm the hashes equal.

### 8. Handle deployed SHA divergence

- If the deployed SHA is ahead of local HEAD and exists on `origin/main`, fast-forward first with `git pull --ff-only origin main`, rerun gates, then complete step 7.
- If history is divergent, stop. Report both divergent tip commits and await owner instruction. Never rebase, reset, force-push, or clean.
- If the deployed SHA is not in fetched refs, continue only if local and remote reconciliation is otherwise clear; report the distinction.

### 9. Redeploy from the clean commit

The single authorized Vercel mutation in this workflow is:

```powershell
vercel --prod
```

Capture the deployment URL, then run:

```powershell
vercel inspect <deployment-url> --json
```

Required values:

- `meta.githubCommitSha == local HEAD == origin/main`
- `meta.gitDirty` absent or exactly `"0"`

If `gitDirty=1` persists, stop and report the remaining uncommitted file rather than accepting or hiding it.

## 10. Owner actions

Print, but do not execute:

1. **Production environment variables:** Enter only the exact classified Production key names and supplied secret values in Vercel settings.
2. **Preview environment variables:** Enter only `TEST_USER_PASSWORD` and `TEST_USERS_ALLOWED` with test values.
3. **Node version:** The Vercel project is 26.x while local validation may use 24.22.0. Owner should decide whether to pin `engines.node` to an aligned LTS and update the Vercel setting. Do not change package metadata or project settings without approval.
4. **Deploy hook:** Delete or correct the dashboard-only hook whose Branch field contains `.vercel.app/`. Do not modify it in this prompt.

No secret values may be sent back to this chat.

## 11. Final re-verification

After owner confirms environment entry and redeployment:

```powershell
vercel env ls --environment production
vercel env ls --environment preview
git rev-parse HEAD
git rev-parse origin/main
vercel inspect <deployment-url> --json
```

Verify:

- Deployed SHA equals local HEAD equals origin/main
- `gitDirty` absent or `"0"`
- Production names exactly match the classified set
- `TEST_USER_PASSWORD`, `TEST_USERS_ALLOWED`, and `VERCEL_OIDC_TOKEN` are absent from Production
- `NODE_TLS_REJECT_UNAUTHORIZED` absent in all scopes
- All eight routes return 200 and contain genuine content
- Public protection remains public with direct headers and no redirect
- No DNS, domain, registrar, deSEC, DS, or protection mutation occurred

## Final report format

Report raw evidence in this exact order:

1. **History reconciliation** - classification and relevant commits
2. **gitDirty explanation and resolution** - CLI versus Git push and clean-commit result
3. **Route findings** - status, length, title, error boundary, Supabase failure, and genuine/degraded verdict per route
4. **Environment key classification** - Production, Preview, and excluded; `SERVICE_ROLE_KEY` security result
5. **Release SHAs** - local HEAD, origin/main, deployed SHA, and gitDirty
6. **Gate table** - G2, G3, G4, G5 with evidence and verdict
7. **Owner actions outstanding** - environment entry, Node alignment, Deploy Hook correction
8. **Residual worktree entries** - unchanged and retained

Before every verdict, label it explicitly as **PROPOSED**, **IMPLEMENTED**, **TESTED**, or **VERIFIED**. A gate without raw command output is not VERIFIED.

Use this gate table structure:

| Gate | Verdict | Evidence |
|---|---|---|
| G2 Clean commit provenance | PASS / FAIL / BLOCKED | raw SHA and gitDirty evidence |
| G3 Route content | PASS / FAIL / BLOCKED | per-route status and content evidence |
| G4 Environment classification | PASS / FAIL / BLOCKED | names-only output and security search |
| G5 Public route smoke test | PASS / FAIL / BLOCKED | eight codes and final HTML checks |
