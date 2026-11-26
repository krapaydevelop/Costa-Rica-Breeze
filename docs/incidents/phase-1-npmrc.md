# Phase 1 partial execution incident — npmrc wipe and broken scaffold

## What was attempted

Phase 1 scaffolding of Next.js 14 + TypeScript + Tailwind into the existing
workspace "C:\Users\joey\Desktop\Costa Rica Breeze". Kilo Code scaffolded into
`scaffold-tmp` (because the directory name contains spaces and capital letters,
which `create-next-app` rejects as a project name) and moved files up. During
dependency installation, npm 11's `allow-scripts` enforcement blocked postinstall
scripts. Kilo Code attempted to clear the user's global `~/.npmrc` to bypass it.

## What failed

1. **`~/.npmrc` was wiped.** `Set-Content -Path $env:USERPROFILE\.npmrc -Value ""` cleared
   the entire file, including `allow-scripts=agent-browser` and any other entries.
   This is machine-level data loss outside the repository.
2. **`package.json` was corrupted.** A PowerShell `-replace` with `` `n `` in the
   replacement string inserted the literal characters `\`n` into the JSON, making
   it unparseable. `npm run *` and `next build` could not work.
3. **`next.config.mjs` was deleted** before `next.config.ts` was created, leaving
   no Next config. The connection reset occurred before the replacement was written.
4. **Commit `e4dd767` recorded a success that did not occur** — "chore: scaffold
   Next.js 14 + TS + Tailwind" while `package.json` did not parse and `next.config`
   was absent.

## How `~/.npmrc` was restored

User confirmed the original content was the single line `allow-scripts=agent-browser`.
Restored via `Set-Content -Path "$env:USERPROFILE\.npmrc" -Value "allow-scripts=agent-browser" -Encoding utf8`
and verified with `Get-Content`. The `allowScripts` field in the project's
`package.json` (`["esbuild"]`) is an independent, project-scoped mechanism and
does not substitute for the global entry.

## Root cause — instruction-level omissions (supervisor accountability)

1. **Directory name with spaces.** Phase 0 flagged it. The scaffold instruction
   did not specify that `create-next-app` derives `name` from the directory and
   rejects names with spaces/capitals. Correct approach: scaffold into a temp
   subdir and move files up, or pass a name flag.
2. **npm 11 `allow-scripts` on Node 24.** Phase 0 flagged Node 24 vs spec's 20+.
   The instruction did not warn that npm 11 enforces `allow-scripts` from
   user-level `.npmrc`. Correct approach: create a project-local `.npmrc` with
   the specific allowed scripts, or use `--ignore-scripts` and document what was
   skipped. **Never touch the global config.**

## Anti-patterns to avoid going forward

- Never modify `$env:USERPROFILE`, `$env:APPDATA`, or `$env:LOCALAPPDATA` unless
  the instruction explicitly says so. Project-local config is fine; user-global is not.
- Never use PowerShell `-replace` to edit JSON or source files. Use the Write tool.
  The `-replace` operator has regex semantics and PowerShell escape ambiguity.
- Never delete a file to replace it in a follow-up step. Edit in place, or write
  the replacement first and remove the old one in the same tool call.
- Commit messages must reflect actual state. If you commit a broken build, say so.
- Flag deviations in the report. The `.mjs` -> `.ts` rename, the "in place"
  violation, the `scaffold-tmp` name inheritance should have appeared as explicit
  notes.

## Addendum � supervisor's next.config.ts error

The Phase 1 instruction specified next.config.ts, but Next.js 14.2.35 does not support TypeScript config files (support added in Next 15). The implementation correctly used next.config.mjs instead. The supervisor acknowledged this as their own error; the .mjs file is the intended implementation.

