# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK · approved · source: requirements:technology-stack

Product owner approved an exact technology stack: Django backend, AWS hosting, PostgreSQL database, Angular frontend. Design must use exactly these, no substitutions.

- Backend: Django 5.1.
- Cloud: AWS -- chosen because a private, low-traffic RSVP app needs modest, reliable hosting for the web app, database and outbound confirmation emails; AWS scales down to small, inexpensive instances so the app isn't paying for unused capacity.
- Database: PostgreSQL 16 -- data is simple and relational (organisers own events, events own RSVPs); PostgreSQL enforces 'one RSVP per email per event' as a hard uniqueness rule at the data level, preventing duplicate RSVPs even from simultaneous submissions and keeping live RSVP counts accurate; deleting an event cleanly removes its guest list.
- Frontend: Angular 22.

### REQ-SERVICES · approved · source: requirements:services

Product owner approved one runtime service: SendGrid for transactional confirmation emails, configured via an API key environment variable.

- Email: SendGrid (SaaS), env var SENDGRID_API_KEY -- every successful RSVP triggers exactly one confirmation email to the guest; SendGrid delivers these transactional emails reliably via API key so confirmations land in inboxes rather than spam.
- Required API key: SENDGRID_API_KEY.

### REQ-SCOPE · approved · source: requirements:scope

Requirements version 1, delivery scope 'lightweight'. Defines what is in scope (organiser accounts, event management, guest RSVP, guest list/counts, documentation) and explicitly out of scope (guest self-service RSVP changes, waitlists).

In scope: organiser email/password sign-up and login; event creation (name, date, place, max guests); private dashboard of organiser's own events; edit event details; cancel/delete an event (disables public link, removes guest list); past events stay visible until deleted; per-event guest list and live RSVP count; public RSVP link guests use without logging in; guest RSVP by name and email; capacity rule stopping RSVPs when full; duplicate-email rejection per event; setup and usage documentation; free app with no payments/billing/ticketed RSVPs; guest RSVP covers that guest only (no plus-ones/party size); no consent banner or data export/erasure portal.
Out of scope -- not to be designed or built: guest self-service to cancel or change their own RSVP; waitlist when an event is full.

### REQ-FEAT-AUTH · approved · source: requirements:Sign-in & accounts

Organiser account creation, login, logout/session-expiry, and protection of organiser-only pages.

- Organiser sign-up: create account with email + password meeting stated rules; duplicate emails rejected without creating a second account; invalid email or weak password refused with a message explaining what to fix.
- Organiser login: sign in with email/password to reach private dashboard; wrong email or password shows a single generic failure message that does not reveal which field was wrong.
- Logout & session expiry: organiser can log out to end session; session also expires after inactivity; after logout or expiry, must sign in again to reach any organiser-only page.
- Protect organiser pages: dashboards and event management require sign-in; unauthenticated visitors requesting organiser-only pages/actions directly are denied and sent to sign in.

### REQ-FEAT-EVENTS · approved · source: requirements:Managing events

Signed-in organisers create, view, edit, and cancel/delete their own events; events are isolated per organiser.

- Create an event: name, date, place, and a positive whole-number max guests; on success event is owned by that organiser and gets a unique public RSVP link; missing fields or invalid max-guests refused with validation message.
- Private events dashboard: lists only the organiser's own events, each showing at least name, date, place and live RSVP count; other organisers' events never shown; past events stay visible until deleted.
- Edit event details: organiser edits name, date, place, max guests of an owned event; changes appear on dashboard and public RSVP page; lowering max guests below current RSVP count retains existing RSVPs but blocks new ones until count is below new capacity.
- Cancel or delete an event: organiser cancels/deletes an owned event after confirming; disables its public RSVP link and removes its guest list; a guest opening the former link is told the event is no longer accepting RSVPs.

### REQ-FEAT-RSVP · approved · source: requirements:Guest RSVP

Anonymous guests RSVP via a public link with name and email; server enforces capacity and duplicate-email rules and sends one confirmation email per successful RSVP.

- Guest RSVP via public link: anonymous guest submits name and email without an account; valid submission recorded with on-screen confirmation; missing name or invalid email refused with validation message.
- Capacity rule when full: server stops accepting RSVPs once max guests reached; guest shown event is full with no waitlist offered; attendance never exceeds set capacity.
- One RSVP per email: server rejects a second RSVP from the same email for the same event, telling guest that email has already RSVP'd; same email can RSVP to a different event since rule is per-event.
- Confirmation email after RSVP: exactly one confirmation email with event details sent to the guest's address, no reminders/follow-ups; if email provider is unavailable, RSVP is still saved and the delivery failure does not crash the flow.

**Related:** REQ-SERVICES

### REQ-FEAT-GUESTLIST · approved · source: requirements:Guest list & counts

Organisers view the guest list and live RSVP count for events they own; access to other organisers' guest lists is denied.

- Guest list and live count: organiser opens an owned event to see each guest's name and email and a count reflecting current RSVPs, updating as new RSVPs come in; access to the guest list of an event they do not own is denied.

### REQ-FEAT-DOCS · approved · source: requirements:Documentation

Setup and usage documentation covering configuration (with placeholder-only credentials) and organiser usage.

- Setup and usage documentation: explains how to configure the database and the transactional email provider API key using placeholders only, no real credentials shown. Also shows an organiser how to sign up, create and edit events, share a public RSVP link, and read the guest list and live count.

**Related:** REQ-SERVICES

### NFR-001 · approved · source: requirements:NFR-001

[security] Organiser passwords stored only as hashes, never in plain text.

No one reading the stored data can see an organiser's password; passwords are stored only in hashed form.

**Related:** REQ-FEAT-AUTH

### NFR-002 · approved · source: requirements:NFR-002

[security] Sessions end on logout and expire after inactivity.

A signed-in organiser's session ends on logout and expires after a period of inactivity; any organiser-only action is rejected after that until they sign in again.

**Related:** REQ-FEAT-AUTH

### NFR-003 · approved · source: requirements:NFR-003

[security] Organiser pages require authentication.

Only authenticated organisers can view or change event data; an unauthenticated visitor requesting an organiser-only page or action directly is denied and redirected to sign in.

**Related:** REQ-FEAT-AUTH

### NFR-004 · approved · source: requirements:NFR-004

[security] Login failure message reveals nothing about which field was wrong.

A failed login shows a single generic message that does not reveal whether the email or the password was wrong.

**Related:** REQ-FEAT-AUTH

### NFR-005 · approved · source: requirements:NFR-005

[privacy] Each organiser can see and manage only their own data.

An organiser can view and manage only the events, guest lists and RSVP counts they own; another organiser's events and guests are never shown and attempts to view or change them are denied.

**Related:** REQ-FEAT-EVENTS, REQ-FEAT-GUESTLIST

### NFR-006 · approved · source: requirements:NFR-006

[performance] Capacity and duplicate rules hold under simultaneous RSVPs.

The server enforces limits even when guests submit at the same moment: never records more RSVPs than an event's maximum, and never records two RSVPs for the same email on the same event. Target: no more than max guests per event; one RSVP per email per event.

**Related:** REQ-FEAT-RSVP

### NFR-007 · approved · source: requirements:NFR-007

[availability] RSVP flow survives email provider failure.

If the transactional email provider is misconfigured or unavailable, a guest's RSVP is still saved and the delivery failure is handled without crashing the RSVP flow.

**Related:** REQ-FEAT-RSVP, REQ-SERVICES

### NFR-008 · approved · source: requirements:NFR-008

[privacy] Guest data removed when its event is removed.

Cancelling or deleting an event removes its guest list, so guest name and email data is kept only while the event exists.

**Related:** REQ-FEAT-EVENTS, REQ-FEAT-GUESTLIST

### NFR-009 · approved · source: requirements:NFR-009

[security] Documentation shows only placeholder credentials.

All documentation shows credentials such as the email provider API key as placeholders in angle brackets only, never real values.

**Related:** REQ-FEAT-DOCS

### NFR-010 · approved · source: requirements:NFR-010

[usability] Responsive web app across common screen sizes.

The app is a responsive web application that works across common screen sizes so organisers and guests can use it on desktop and mobile browsers.

### NFR-011 · approved · source: requirements:NFR-011

[compliance] (accepted risk) No consent banner or data export/erasure portal.

Given the private, small-scale use, no consent banner and no data-subject export or erasure portal is built; guest data is managed only through the organiser deleting events. Accepted risk, not a built compliance control.

**Related:** REQ-SCOPE

### NFR-012 · approved · source: requirements:NFR-012

[scalability] (accepted risk) Built for one organiser's small, private, low-traffic use, not public multi-tenant scale.

The app is built for small private scale rather than public multi-tenant scale, so large-scale capacity is not provided. Accepted risk.

**Related:** REQ-SCOPE
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Organiser email and password sign-up and login, Event creation with name, date, place and max guests, Private dashboard of the organiser's own events, Edit event details, Cancel or delete an event (disables its public link and removes its guest list), Past events stay visible to the organiser until deleted, Per-event guest list and live RSVP count, Public RSVP link that guests open without logging in, Guest RSVP by name and email, Capacity rule: stop accepting RSVPs when the event is full, Duplicate rule: reject a second RSVP from the same email for the same event, Setup and usage documentation, Free app — no payments, billing or ticketed RSVPs, No guest self-service to change or cancel an RSVP, No waitlist when an event is full, Guest RSVP covers that guest only — no plus-ones or party size, No consent banner or data export/erasure portal

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Django | — |
| cloud | AWS | A private, low-traffic RSVP app needs modest, reliable hosting for the web app, the database and outbound confirmation emails. AWS covers all of this and scales down to small, inexpensive instances, so you are not paying for capacity a small private audience will never use. |
| database | PostgreSQL | Your data is simple and relational — organisers own events, events own RSVPs — which is exactly what a relational database is for. PostgreSQL lets the server enforce 'one RSVP per email per event' as a hard uniqueness rule at the data level, so even two guests clicking at the same moment cannot create a duplicate, and the live RSVP count stays accurate. Deleting an event cleanly removes its guest list in the same place. |
| frontend | Angular | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Organiser Accounts and Authentication

Organisers sign up and sign in with email and password so that they have a private, secured space to manage their own events. Passwords are stored hashed and sessions can be ended, as outcomes the organiser can verify. Assumption: session/token-based authentication over a relational, server-side data store; this is a free app with no payment or billing tied to accounts.

### US-001: Organiser sign-up with email and password

**Priority:** critical

> As a prospective organiser, I want to sign up with my email address and a password, so that I can create and manage my own events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the sign-up page and no account exists for my email | I submit a valid email and a password that meets the stated requirements | my account is created, my password is stored only in hashed form (never in plain text), and I am signed in or directed to sign in |
| AC-002 | I am on the sign-up page | I submit an email that already has an account | the account is not duplicated and I see a message that the email is already registered |
| AC-003 | I am on the sign-up page | I submit an invalid email or a password that does not meet the stated requirements | the account is not created and I see a validation message explaining what to fix |

### US-002: Organiser login

**Priority:** critical

> As a registered organiser, I want to log in with my email and password, so that I can reach my private dashboard and events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have a registered account | I submit my correct email and password | I am authenticated and taken to my dashboard |
| AC-005 | I am on the login page | I submit an incorrect email or password | I am not authenticated and I see a generic failure message that does not reveal which field was wrong |

### US-003: Organiser logout and session expiry

**Priority:** high

> As a signed-in organiser, I want my session to end when I log out and to expire after a period of inactivity, so that my account and my events stay protected on shared or unattended devices.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am signed in | I choose to log out | my session ends and I must sign in again to reach any organiser-only page |
| AC-007 | I am signed in and leave the session idle beyond the configured expiry period | I next attempt an organiser-only action | the expired session is rejected and I am required to sign in again |

### US-004: Only authenticated organisers reach organiser pages

**Priority:** high

> As a organiser, I want organiser dashboards and event management to require authentication, so that no unauthenticated visitor can view or change event data.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am not signed in | I request an organiser-only page or action directly | I am denied access and redirected to sign in |

## EPIC-002: Event Management

Signed-in organisers create, edit, and cancel/delete their own events and see only their own events. Each event has name, date, place and max guests. Cancelling or deleting an event disables its public RSVP link and removes its guest list; past events remain visible until deleted. Assumption: a guest can RSVP for themselves only (name + email); there is no plus-ones/party-size field.

### US-005: Create an event

**Priority:** critical

> As a signed-in organiser, I want to create an event with a name, date, place and maximum number of guests, so that I can start collecting RSVPs for it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-009 | I am signed in and on the create-event form | I submit a name, date, place and a max-guests value that is a positive whole number | the event is created, owned by me, and a unique public RSVP link is generated for it |
| AC-010 | I am on the create-event form | I submit with a missing required field or a max-guests value that is not a positive whole number | the event is not created and I see a validation message identifying the problem |

### US-006: Private dashboard of my own events

**Priority:** high

> As a signed-in organiser, I want a dashboard listing only the events I created, so that I can manage my events without seeing anyone else's.

| ID | Given | When | Then |
|---|---|---|---|
| AC-011 | I am signed in and have created events | I open my dashboard | I see only the events I own, each showing at least its name, date, place and live RSVP count |
| AC-012 | another organiser has created events | I view my dashboard | their events are never shown to me |
| AC-013 | I have events whose date is in the past and have not deleted them | I view my dashboard | those past events remain visible to me |

### US-007: Edit event details

**Priority:** high

> As a signed-in organiser, I want to edit an event's name, date, place and max guests, so that I can correct or update event information.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I own an event | I change its details to valid values and save | the updated details are stored and shown on my dashboard and on the public RSVP page |
| AC-015 | I own an event that already has RSVPs | I lower its max guests to a number below the current RSVP count and save | existing RSVPs are retained and no new RSVPs are accepted until the count is below the new capacity |
| AC-016 | I attempt to edit an event I do not own | I submit the change | the change is rejected and the event is not modified |

### US-008: Cancel or delete an event

**Priority:** high

> As a signed-in organiser, I want to cancel or delete an event, which disables its public link and removes its guest list, so that I can stop RSVPs and remove an event and its guest data when it is no longer needed.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | I own an event with an active public RSVP link | I cancel or delete it and confirm | the event's public RSVP link no longer accepts RSVPs and its guest list is removed |
| AC-018 | an event has been cancelled or deleted | a guest opens its former public RSVP link | they cannot RSVP and are shown a message that the event is no longer accepting RSVPs |
| AC-019 | I attempt to cancel or delete an event I do not own | I submit the action | it is rejected and the event is unchanged |

## EPIC-003: Guest RSVP via Public Link

Anonymous guests open an event's public RSVP link without logging in and RSVP with their name and email. The server enforces capacity (stop at max guests) and duplicate rules (reject a second RSVP from the same email for the same event), and sends one confirmation email per successful RSVP. Assumptions: confirmation emails are sent through a transactional email provider (e.g. SendGrid) configured with an API key placeholder such as <your-email-provider-api-key>; only a single confirmation email is sent, with no reminders or follow-ups; there is no guest self-service to change or cancel an RSVP and no waitlist when full; the guest RSVPs for themselves only with no plus-ones or party size.

### US-009: Guest submits an RSVP without logging in

**Priority:** critical

> As a invited guest, I want to open the event's public link and RSVP with my name and email, so that the organiser knows I am attending without me needing an account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | an event is active and below capacity and I have not already RSVP'd with my email | I open its public RSVP link and submit a valid name and email | my RSVP is recorded for that event and I see a success confirmation on screen |
| AC-021 | I am on the public RSVP page | I submit with a missing name or an invalid email | the RSVP is not recorded and I see a validation message identifying the problem |
| AC-022 | I am a guest | I open the public RSVP link | I can complete the RSVP without being asked to create an account or log in |

### US-010: Capacity rule stops RSVPs when full

**Priority:** critical

> As a organiser, I want the server to stop accepting RSVPs once the event reaches its max guests, so that attendance never exceeds the capacity I set.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | an event has reached its max-guests capacity | a new guest attempts to RSVP via the public link | the RSVP is refused and the guest sees a message that the event is full, with no waitlist offered |
| AC-024 | an event is one RSVP below capacity | two guests attempt to RSVP at the same time | the server accepts RSVPs only up to the capacity and refuses the one that would exceed it |

### US-011: Duplicate rule rejects repeat email for the same event

**Priority:** critical

> As a organiser, I want the server to reject a second RSVP from the same email for the same event, so that each guest is counted only once per event.

| ID | Given | When | Then |
|---|---|---|---|
| AC-025 | an email has already RSVP'd to an event | the same email is submitted again for that same event | the second RSVP is rejected and the guest is told that email has already RSVP'd |
| AC-026 | an email has RSVP'd to one event | the same email RSVPs to a different event that is active and below capacity | that RSVP is accepted because the duplicate rule applies per event |

### US-012: Confirmation email after a successful RSVP

**Priority:** high

> As a guest who RSVP'd, I want to receive a confirmation email, so that I have a record that my RSVP was accepted.

| ID | Given | When | Then |
|---|---|---|---|
| AC-027 | my RSVP is successfully recorded | the RSVP is saved | exactly one confirmation email containing the event details is sent to the email I provided, and no reminder or follow-up emails follow |
| AC-028 | the transactional email provider is misconfigured or unavailable | my RSVP is recorded | my RSVP is still saved and the delivery failure is handled without crashing the RSVP flow |

## EPIC-004: Guest List and Live RSVP Count

Organisers view the guest list and live RSVP count for each of their own events. There is no guest-list export and no consent banner or data-subject export/erasure portal, consistent with private small-scale use; guest data is removed when the event is cancelled or deleted.

### US-013: View per-event guest list and live count

**Priority:** high

> As a signed-in organiser, I want to see the guest list and a live RSVP count for each of my events, so that I know who is attending and how many spaces remain.

| ID | Given | When | Then |
|---|---|---|---|
| AC-029 | I own an event with recorded RSVPs | I open that event's detail view | I see each guest's name and email and a count that reflects the current number of RSVPs |
| AC-030 | a new RSVP is recorded for my event | I view or refresh the event's guest list | the guest list and count reflect the new RSVP |
| AC-031 | an event I do not own has RSVPs | I attempt to view its guest list | access is denied and I cannot see its guests |

## EPIC-005: Setup and Usage Documentation

Documentation covers configuring and running the app and using it as an organiser. Credentials in documentation are shown as placeholders only, never real values.

### US-014: Setup and usage documentation

**Priority:** medium

> As a person deploying or using the app, I want documentation for configuring the app and using it as an organiser, so that I can set up email delivery and run events without guesswork.

| ID | Given | When | Then |
|---|---|---|---|
| AC-032 | I am setting up the app | I follow the setup documentation | it explains how to configure the database and the transactional email provider API key using placeholders such as <your-email-provider-api-key>, with no real credentials shown |
| AC-033 | I am a new organiser | I read the usage documentation | it explains how to sign up, create and edit events, share a public RSVP link, and read the guest list and live count |
<!-- sdlc:auto:end epics -->
