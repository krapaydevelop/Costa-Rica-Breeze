# PHASE 7 — PROJECT OWNER APPROVAL & EXECUTION AUTHORISATION (DRAFT)

## 1. Runbook Location
- **Status:** NO EXISTING RUNBOOK FOUND in repository
- **Produced as:** DRAFT (newly created, not derived from existing document)
- **Path:** `docs/phase-7-runbook-draft.md`

## 2. Objectives
- Production migration procedure
- DNS configuration
- Monitoring setup
- Backup/restore procedures
- Incident response
- Owner training materials outline

## 3. Technical Scope
- Supabase production database
- Vercel production deployment
- DNS/domain configuration
- Monitoring and alerting
- Backup and restore
- Incident response procedures

## 4. Planned Operations & Gate Classification

| # | Operation | Gate | Status |
|---|-----------|------|--------|
| 1 | Apply migration 20260129000000 to live DB | GATE A | PENDING OWNER APPROVAL |
| 2 | Production Vercel deploy | GATE A | PENDING OWNER APPROVAL |
| 3 | DNS/domain configuration | GATE A | PENDING OWNER APPROVAL |
| 4 | Monitoring setup (Sentry/Vercel Analytics) | GATE B | PENDING OWNER APPROVAL |
| 5 | Backup/restore test | GATE B | PENDING OWNER APPROVAL |
| 6 | Incident response drill | GATE C | PENDING OWNER APPROVAL |
| 7 | Owner training materials | GATE C | PENDING OWNER APPROVAL |

## 5. Required Resources
- Supabase project owner credentials
- Vercel team owner credentials
- DNS provider credentials
- Monitoring service account

## 6. Database Modifications
- Migration 20260129000000 (SEO fields) — NOT yet applied
- No other migrations pending

## 7. Infrastructure Changes
- Vercel production project
- Custom domain (if applicable)
- Monitoring integration

## 8. Deployment Requirements
- All env vars set in Vercel
- Migration applied
- Owner-pending content supplied
- Images uploaded
- Email verification resolved

## 9. Testing Procedures
- Full test suite (178 tests) must pass
- Build must pass
- Lighthouse audit (mobile + desktop)
- Accessibility audit (axe-core)

## 10. Rollback Procedures
- Vercel: revert to previous deployment
- Supabase: migration rollback scripts (not yet written — PENDING)
- DNS: revert to previous configuration

## 11. Security Considerations
- Service role key never exposed client-side
- RLS policies verified
- Auth hook verified
- No production secrets in git

## 12. Completion Criteria
- Production deploy verified
- All migrations applied
- Monitoring active
- Backup tested
- Owner trained

## 13. Missing/Ambiguous Requirements
- No rollback migration scripts exist
- No monitoring service selected
- No DNS provider identified
- No backup schedule defined
- Owner training materials not started

## 14. Gate Register

| Gate ID | Operation | Classification | Status |
|---------|-----------|---------------|--------|
| G-A-001 | Production migration | GATE A | PENDING OWNER APPROVAL |
| G-A-002 | Production deploy | GATE A | PENDING OWNER APPROVAL |
| G-A-003 | DNS change | GATE A | PENDING OWNER APPROVAL |
| G-B-001 | Monitoring setup | GATE B | PENDING OWNER APPROVAL |
| G-B-002 | Backup/restore test | GATE B | PENDING OWNER APPROVAL |
| G-C-001 | Incident response drill | GATE C | PENDING OWNER APPROVAL |
| G-C-002 | Owner training | GATE C | PENDING OWNER APPROVAL |

## 15. Deliverables
- A: Original runbook audit (this document — no prior runbook existed)
- B: Corrected runbook (this document — DRAFT)
- C: Owner approval document (separate)
- D: Gate register (section 14)
- E: Risk register (section 16)
- F: Technical verification checklist (section 9)
- G: Rollback plan (section 10)
- H: Kilo execution instructions (section 17)
- I: Outstanding owner decisions (section 17)

## 16. Risk Register

| Risk | Impact | Mitigation |
|------|--------|------------|
| Migration fails on live DB | HIGH | Test on staging first; rollback script |
| Production deploy breaks site | HIGH | Vercel instant rollback |
| DNS misconfiguration | MEDIUM | Test with preview domain first |
| Owner content not supplied | MEDIUM | Placeholders in place |
| Image pipeline failure | LOW | Manual upload fallback |

## 17. Outstanding Owner Decisions
1. Approve production migration (G-A-001)
2. Approve production deploy (G-A-002)
3. Approve DNS change (G-A-003)
4. Select monitoring service
5. Select DNS provider
6. Supply owner-pending content (prices, hours, TIN, DPO)
7. Supply 45 photographs
8. Approve Vercel preview deploy

## 18. Kilo Execution Instructions
- Do not execute any production operation without explicit owner approval
- All gates remain PENDING OWNER APPROVAL until owner decision received
- Document approval ≠ execution authorisation
- Report every item as PROPOSED/IMPLEMENTED/TESTED/VERIFIED/PENDING
EOF
echo "done"