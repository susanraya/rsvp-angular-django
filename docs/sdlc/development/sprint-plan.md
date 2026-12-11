# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Organisers can sign up, log in/out with protected sessions, and create events.

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Organiser sign-up with email and password | 5 | backend-agent | — |
| US-002 | Story | Organiser login | 3 | backend-agent | US-001 |
| US-003 | Story | Organiser logout and session expiry | 3 | backend-agent | US-002 |
| US-004 | Story | Only authenticated organisers reach organiser pages | 3 | backend-agent | US-002 |
| US-005 | Story | Create an event | 5 | backend-agent | US-004 |

## Sprint 2: Sprint 2

Organisers manage their event list and edit events; guests can RSVP via the public link.

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-006 | Story | Private dashboard of my own events | 5 | frontend-agent | US-005 |
| US-007 | Story | Edit event details | 5 | backend-agent | US-005 |
| US-009 | Story | Guest submits an RSVP without logging in | 8 | backend-agent | US-005 |
| ↳ US-009-T1 | Task | Add rsvp data model and migration | — | backend-agent | — |
| ↳ US-009-T2 | Task | Implement public event lookup and RSVP submission endpoints | — | backend-agent | — |
| ↳ US-009-T3 | Task | Build public RSVP page in Angular SPA | — | frontend-agent | — |

## Sprint 3: Sprint 3

Events can be cancelled/deleted; RSVP capacity and duplicate rules are enforced; confirmation emails are sent.

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-008 | Story | Cancel or delete an event | 5 | backend-agent | US-005 |
| US-010 | Story | Capacity rule stops RSVPs when full | 5 | backend-agent | US-009 |
| US-011 | Story | Duplicate rule rejects repeat email for the same event | 3 | backend-agent | US-009 |
| US-012 | Story | Confirmation email after a successful RSVP | 5 | integration-agent | US-009 |

## Sprint 4: Sprint 4

Organisers can view the guest list and live count; setup/usage documentation is published.

Capacity: 20 points · Committed: 8

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-013 | Story | View per-event guest list and live count | 5 | frontend-agent | US-005, US-009 |
| US-014 | Story | Setup and usage documentation | 3 | devops-agent | US-001, US-005, US-009, US-012, US-013 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
