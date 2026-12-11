# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Organiser sign-up with email and password | US-001 | 1 | POST /auth/signup, api, db, organiser, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | Organiser login | US-002 | 1 | POST /auth/login, api, db, organiser, session_token, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-003 | EPIC-001 | Organiser logout and session expiry | US-003 | 1 | POST /auth/logout, api, db, session_token | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-004 | EPIC-001 | Only authenticated organisers reach organiser pages | US-004 | 1 | api, session_token, spa | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-005 | EPIC-002 | Create an event | US-005 | 1 | POST /events, api, db, event, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Private dashboard of my own events | US-006 | 2 | GET /events, api, event, rsvp, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-007 | EPIC-002 | Edit event details | US-007 | 2 | PATCH /events/{id}, api, db, event, rsvp, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-008 | EPIC-002 | Cancel or delete an event | US-008 | 3 | DELETE /events/{id}, api, db, event, rsvp, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-009 | EPIC-003 | Guest submits an RSVP without logging in | US-009, US-009-T1, US-009-T2, US-009-T3 | 2 | GET /public/events/{public_token}, POST /public/events/{public_token}/rsvps, api, db, event, rsvp, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-010 | EPIC-003 | Capacity rule stops RSVPs when full | US-010 | 3 | POST /public/events/{public_token}/rsvps, api, db, event, rsvp | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-003 | Duplicate rule rejects repeat email for the same event | US-011 | 3 | POST /public/events/{public_token}/rsvps, api, db, rsvp | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-003 | Confirmation email after a successful RSVP | US-012 | 3 | POST /public/events/{public_token}/rsvps, api, email, rsvp | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-013 | EPIC-004 | View per-event guest list and live count | US-013 | 4 | GET /events/{id}, api, event, rsvp, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-014 | EPIC-005 | Setup and usage documentation | US-014 | 4 | — | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
