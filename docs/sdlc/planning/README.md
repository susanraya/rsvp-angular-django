# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password to get a private, secured space to manage their own events, with hashed passwords and endable sessions.

Assumption: session/token-based authentication over a relational, server-side data store; free app, no payment or billing tied to accounts.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Signed-in organisers create, edit, and cancel/delete their own events, seeing only their own; cancelling/deleting disables the public link and removes the guest list, while past events stay visible until deleted.

Assumption: a guest can RSVP for themselves only (name + email); no plus-ones/party-size field.

**Related:** US-005, US-006, US-007, US-008

### EPIC-003 · approved · source: planning:EPIC-003

Anonymous guests RSVP via an event's public link with name and email; server enforces capacity and duplicate-email rules and sends one confirmation email per successful RSVP.

Assumptions: confirmation emails sent through a transactional email provider (e.g. SendGrid) configured with an API key placeholder such as <your-email-provider-api-key>; only a single confirmation email, no reminders/follow-ups; no guest self-service to change/cancel an RSVP and no waitlist when full; guest RSVPs for themselves only, no plus-ones/party size.

**Related:** US-009, US-010, US-011, US-012

### EPIC-004 · approved · source: planning:EPIC-004

Organisers view the guest list and live RSVP count for each of their own events.

No guest-list export and no consent banner or data-subject export/erasure portal, consistent with private small-scale use; guest data is removed when the event is cancelled or deleted.

**Related:** US-013

### EPIC-005 · approved · source: planning:EPIC-005

Documentation covers configuring and running the app and using it as an organiser.

Credentials in documentation are shown as placeholders only, never real values.

**Related:** US-014
<!-- sdlc:auto:end narrative -->
