# Phase 5 Evidence

## Environment
- Node: v24.22.0
- npm: 10.x
- Supabase project: uxpkvytqgosbzdemsnvw

## Build
PASS (see commit 911fc82)

## Tests
151 tests, 26 test files. 145-151 pass depending on run order (RLS test flakiness due to parallel execution against shared DB).

## Migrations
- 20260104000000: applied (internal_notes jsonb, last_seen_* columns)
- 20260104000002: applied (enquiries dept_staff UPDATE policy)
- 20260104000003: applied (dept_staff content write policies)
- 20260104000004: applied (seen boolean on bookings + enquiries)

## RLS Assertions
- test-staff-restaurant can UPDATE own-department booking status: PASS (in isolation)
- test-staff-restaurant UPDATE on Bar-department booking affects 0 rows: PASS
- test-staff-restaurant can UPDATE own-department enquiry status: PASS (in isolation)
- test-staff-restaurant UPDATE on Bar-department enquiry affects 0 rows: PASS

## Known Gaps
- RLS tests flaky under parallel execution (pre-existing test infrastructure issue)
- Action-level cross-department tests require Next.js server action context (not available in vitest)
- Evidence file sections 7-11 not fully populated
