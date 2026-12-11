# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password to get a private, secured space to manage their own events, with hashed password storage and the ability to end sessions.

Assumption stated in input: session/token-based authentication over a relational, server-side data store; this is a free app with no payment or billing tied to accounts.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Signed-in organisers create, edit, and cancel/delete their own events, seeing only their own events; cancelling/deleting disables the public RSVP link and removes the guest list, while past events stay visible until deleted.

Assumption stated in input: a guest can RSVP for themselves only (name + email); there is no plus-ones/party-size field.

**Related:** US-005, US-006, US-007, US-008

### EPIC-003 · approved · source: planning:EPIC-003

Anonymous guests RSVP via an event's public link with name and email, with the server enforcing capacity and per-event duplicate-email rules and sending one confirmation email per successful RSVP.

Assumptions stated in input: confirmation emails are sent through a transactional email provider (e.g. SendGrid) configured with an API key placeholder such as <your-email-provider-api-key>; only a single confirmation email is sent, with no reminders or follow-ups; no guest self-service to change/cancel an RSVP and no waitlist when full; guest RSVPs for themselves only, no plus-ones or party size.

**Related:** US-009, US-010, US-011, US-012

### EPIC-004 · approved · source: planning:EPIC-004

Organisers view the guest list and a live RSVP count for each of their own events.

Stated in input: no guest-list export and no consent banner or data-subject export/erasure portal, consistent with private small-scale use; guest data is removed when the event is cancelled or deleted.

**Related:** US-013

### EPIC-005 · approved · source: planning:EPIC-005

Documentation covers configuring and running the app and using it as an organiser.

Stated in input: credentials in documentation are shown as placeholders only, never real values.

**Related:** US-014

### SPRINT-1 · approved · source: plan:Sprint 1

Sprint 1 goal: organisers can sign up, log in/out with protected sessions, and create events. Capacity: 20 points.

Stories inferred from the sprint goal text (sign-up, login, logout/session expiry, authenticated-only pages, create event = US-001 through US-005); the input does not explicitly tag which plan items belong to which sprint.

**Related:** US-001, US-002, US-003, US-004, US-005, EPIC-001, EPIC-002

### SPRINT-2 · approved · source: plan:Sprint 2

Sprint 2 goal: organisers manage their event list and edit events; guests can RSVP via the public link. Capacity: 20 points.

Stories/tasks inferred from the sprint goal text (dashboard, edit event = US-006, US-007; public RSVP submission = US-009 and its tasks US-009-T1/T2/T3); the input does not explicitly tag which plan items belong to which sprint.

**Related:** US-006, US-007, US-009, US-009-T1, US-009-T2, US-009-T3, EPIC-002, EPIC-003

### SPRINT-3 · approved · source: plan:Sprint 3

Sprint 3 goal: events can be cancelled/deleted; RSVP capacity and duplicate rules are enforced; confirmation emails are sent. Capacity: 20 points.

Stories inferred from the sprint goal text (cancel/delete = US-008, capacity rule = US-010, duplicate rule = US-011, confirmation email = US-012); the input does not explicitly tag which plan items belong to which sprint.

**Related:** US-008, US-010, US-011, US-012, EPIC-002, EPIC-003

### SPRINT-4 · approved · source: plan:Sprint 4

Sprint 4 goal: organisers can view the guest list and live count; setup/usage documentation is published. Capacity: 20 points.

Stories inferred from the sprint goal text (guest list/live count = US-013, setup/usage documentation = US-014); the input does not explicitly tag which plan items belong to which sprint.

**Related:** US-013, US-014, EPIC-004, EPIC-005
<!-- sdlc:auto:end narrative -->
