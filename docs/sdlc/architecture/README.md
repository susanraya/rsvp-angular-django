# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Approved v1 architecture: Angular 22 SPA on its own host calling a Django 5.1 REST API on another host, backed by PostgreSQL 16, deployed on AWS, with SendGrid for transactional email.

Organisers sign up and sign in using server-side token sessions: login returns an opaque token in the response body, the SPA stores it and sends it as Authorization: Bearer on every call, and logout plus idle expiry revoke it server-side. Organisers create, edit and delete their own events and view per-event guest lists and live counts. Anonymous guests RSVP via a public per-event link; PostgreSQL enforces capacity and one-RSVP-per-email-per-event as hard rules under concurrency. Each successful RSVP triggers one transactional confirmation email via SendGrid; the RSVP is saved even if email delivery fails.

**Related:** US-001, US-002, US-003, US-004, US-005, US-006, US-007, US-008, US-009, US-010, US-011, US-012, US-013, US-014

### ARCH-COMPONENT-SPA · approved · source: architecture:components:spa

Angular 22 single-page app serving organiser sign-up/login, dashboard, event CRUD and guest-list views, plus the public RSVP page.

Stores the opaque session token and sends it as Authorization: Bearer on API calls. Reads the API base URL from an injected environment value rather than hardcoding it. Served on its own origin, separate from the API.

**Related:** US-001, US-002, US-003, US-006, US-007, US-008

### ARCH-COMPONENT-API · approved · source: architecture:components:api

Django REST API (Django 5.1 + Django REST Framework) handling authentication/token sessions, event ownership and CRUD, public RSVP acceptance, guest-list retrieval, and confirmation-email triggering.

Centralizes enforcement of event ownership, capacity locking and the per-event duplicate rule, plus auth and ORM-level transactions, in one service.

**Related:** US-001, US-002, US-003, US-004, US-005, US-006, US-007, US-009, US-010, US-011, US-012

### ARCH-COMPONENT-DB · approved · source: architecture:components:db

PostgreSQL 16 is the durable store for organisers, events, RSVPs and session tokens.

Enforces one-RSVP-per-email-per-event via a unique constraint and capacity via transactional row locking, making these hard guarantees even under concurrent writes.

**Related:** US-009, US-010, US-014

### ARCH-COMPONENT-EMAIL · approved · source: architecture:components:email

SendGrid (SaaS) delivers the single transactional confirmation email per successful RSVP.

Invoked via API key after a successful RSVP; delivery failure does not roll back or block the RSVP record.

**Related:** US-012

### ARCH-CRITICALPATH-RSVP · approved · source: architecture:critical_paths:guest_rsvp

Defines the guest RSVP flow with capacity and duplicate enforcement under concurrency.

Anonymous guest submits name and email on an event's public link. API validates input, opens a transaction, locks the event row, counts current RSVPs against max_guests, inserts the RSVP (unique constraint on event+email guards duplicates), commits, then attempts the confirmation email without letting a failure roll back the RSVP.

**Related:** US-008, US-009, US-010, US-011, US-012

### ARCH-CRITICALPATH-LOGIN · approved · source: architecture:critical_paths:organiser_login

Defines the organiser login and token-session lifecycle, including idle expiry and logout revocation.

Organiser submits email and password. API verifies the hashed password, issues an opaque token bound to the user with an idle-expiry timestamp, and returns it in the response body. The SPA stores it and sends it as Authorization: Bearer; logout revokes it, and each request refreshes last-used time to enforce idle expiry.

**Related:** US-002

### ARCH-DATA-MODEL · approved · source: architecture:entities

Core data model: organiser, session_token, event, and rsvp tables back all persistence requirements.

organiser: id, email, password_hash, created_at. session_token: key, organiser_id, created_at, last_used_at. event: id, organiser_id, name, event_date, place, max_guests, public_token, is_cancelled, created_at. rsvp: id, event_id, guest_name, guest_email, confirmation_sent, created_at.

**Related:** US-001, US-002, US-003, US-009, US-010, US-014

### ARCH-API-AUTH-ENDPOINTS · approved · source: architecture:endpoints:auth

Auth endpoints for organiser sign-up, login and logout.

POST /auth/signup - create an organiser account with email and password; rejects duplicates and weak/invalid input. POST /auth/login - authenticate and return an opaque session token in the body. POST /auth/logout - revoke the current session token server-side.

**Related:** US-001, US-002

### ARCH-API-EVENT-ENDPOINTS · approved · source: architecture:endpoints:events

Owned-event endpoints for listing, creating, retrieving, editing and deleting an organiser's own events.

GET /events - list only the signed-in organiser's events with live RSVP count. POST /events - create an event owned by the caller and generate its public token. GET /events/{id} - retrieve one owned event with its guest list and live count. PATCH /events/{id} - edit name, date, place or max guests; lowering capacity keeps existing RSVPs. DELETE /events/{id} - cancel/delete an owned event, disabling its public link and removing its guest list.

**Related:** US-003, US-004, US-005, US-006, US-007

### ARCH-API-PUBLIC-ENDPOINTS · approved · source: architecture:endpoints:public

Public, unauthenticated endpoints for the guest-facing RSVP page.

GET /public/events/{public_token} - public event summary for the RSVP page; indicates if closed or full. POST /public/events/{public_token}/rsvps - record a guest RSVP; enforces capacity and one-per-email, then triggers a confirmation email.

**Related:** US-008, US-009, US-010, US-011

### ARCH-DEPLOYMENT-TOPOLOGY · approved · source: architecture:deployment_nodes

AWS deployment topology: static SPA hosting, a small API compute node, a managed Postgres instance, and an external email SaaS.

Angular SPA Host: S3 + CloudFront static hosting (SPA origin), static build artifacts. Django API: Elastic Beanstalk / small EC2 (API origin), Python 3.12 + Gunicorn, Django 5.1. PostgreSQL: Amazon RDS for PostgreSQL 16. SendGrid: SendGrid transactional email (SaaS), external API.

**Related:** US-014

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions:frontend

Approved frontend stack: Angular 22, over React or Vue alternatives.

The SPA delivers the organiser dashboard and the public RSVP page as a responsive app on its own origin, reading the API base URL from an injected Angular environment variable and storing the Bearer token.

**Related:** US-001, US-002, US-003, US-006, US-007, US-008

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions:backend

Approved backend stack: Django 5.1, over FastAPI or Express alternatives.

Django plus DRF gives auth, ORM-level transactions and validation, enforcing event ownership, capacity locking and the per-event unique rule in one place.

**Related:** US-003, US-004, US-005, US-009, US-010

### ARCH-TECH-DATABASE · approved · source: architecture:technology_decisions:database

Approved database stack: PostgreSQL 16, over MySQL or SQLite alternatives.

A unique constraint on (event_id, guest_email) and SELECT FOR UPDATE on the event row make the duplicate and capacity rules hard guarantees even under simultaneous RSVPs (NFR-006).

**Related:** US-009, US-010

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions:cloud

Approved cloud platform: AWS, over Azure or GCP alternatives.

Small CloudFront+S3 for the SPA, a small compute instance for the API, and RDS for the database scale down to inexpensive capacity for a private low-traffic audience, with outbound email via SendGrid.

**Related:** US-014
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Angular SPA | Angular 22 | Organiser sign-up/login, dashboard, event CRUD, guest-list views, and the public RSVP page; stores the opaque session token and sends it as Authorization: Bearer; reads API base URL from an injected environment value. | api |
| api | Django REST API | Django 5.1 + Django REST Framework | Authentication and token sessions, event ownership and CRUD, public RSVP acceptance with capacity and duplicate enforcement, guest-list retrieval, and triggering confirmation emails. | db, email |
| db | PostgreSQL Database | PostgreSQL 16 | Durable storage of organisers, events, RSVPs and session tokens; enforces one-RSVP-per-email-per-event via a unique constraint and capacity via transactional row locking. | — |
| email | SendGrid Email Service | SendGrid (SaaS) | Delivers the single transactional confirmation email per successful RSVP via API key. | — |

```mermaid
graph TD
  c_spa["Angular SPA"]
  c_api["Django REST API"]
  c_db["PostgreSQL Database"]
  c_email["SendGrid Email Service"]
  c_spa --> c_api
  c_api --> c_db
  c_api --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Guest RSVP with capacity and duplicate enforcement

An anonymous guest submits name and email on an event's public link. The API validates input, opens a transaction, locks the event row, counts current RSVPs against max_guests, inserts the RSVP (unique constraint on event+email guards duplicates), commits, then attempts the confirmation email without letting a failure roll back the RSVP.

- **Components:** spa, api, db, email
- **Modules:** rsvp.views, rsvp.services, rsvp.models, email.client
- **Key functions:** create_rsvp(event_token, name, email), assert_event_open_and_not_full(event), send_confirmation(rsvp)

```mermaid
sequenceDiagram
  participant G as Guest Browser
  participant A as Django API
  participant D as PostgreSQL
  participant E as SendGrid
  G->>A: POST /public/events/{token}/rsvps name,email
  A->>D: BEGIN and SELECT event FOR UPDATE
  A->>D: COUNT rsvps for event
  alt full or cancelled
    A-->>G: 409 event full or closed
  else space available
    A->>D: INSERT rsvp unique event+email
    alt duplicate email
      A-->>G: 409 already RSVP'd
    else inserted
      A->>D: COMMIT
      A->>E: send confirmation email
      E-->>A: accepted or error
      A-->>G: 201 RSVP recorded
    end
  end
```

### Organiser login and token session

The organiser submits email and password. The API verifies the hashed password, issues an opaque token bound to the user with an idle-expiry timestamp, and returns it in the response body. The SPA stores it and sends it as Authorization: Bearer; logout revokes it and each request refreshes last-used time to enforce idle expiry.

- **Components:** spa, api, db
- **Modules:** accounts.views, accounts.auth, accounts.models
- **Key functions:** login(email, password), issue_token(user), authenticate(bearer_token), logout(token)

```mermaid
sequenceDiagram
  participant O as Organiser SPA
  participant A as Django API
  participant D as PostgreSQL
  O->>A: POST /auth/login email,password
  A->>D: fetch user by email
  A->>A: verify password hash
  alt invalid
    A-->>O: 401 generic failure
  else valid
    A->>D: create session token with expiry
    A-->>O: 200 token in body
    O->>O: store token
    O->>A: GET /events Authorization Bearer token
    A->>D: validate token and check idle expiry
    A-->>O: 200 own events
  end
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Angular SPA Host | S3 + CloudFront static hosting (SPA origin) | Static build artifacts | CDN-edge, no app scaling needed | dev |
| Django API | Elastic Beanstalk / small EC2 (API origin) | Python 3.12 + Gunicorn, Django 5.1 | Single small instance, vertical only (low private traffic) | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance, encryption at rest enabled | dev |
| SendGrid | SendGrid transactional email (SaaS) | External API | Managed by provider | dev |

| Source | Target | Protocol |
|---|---|---|
| Angular SPA Host | Django API | HTTPS |
| Django API | PostgreSQL | TLS/PostgreSQL wire |
| Django API | SendGrid | HTTPS |

```mermaid
graph LR
  n_Angular_SPA_Host["Angular SPA Host<br/>S3 + CloudFront static hosting (SPA origin)"]
  n_Django_API["Django API<br/>Elastic Beanstalk / small EC2 (API origin)"]
  n_PostgreSQL["PostgreSQL<br/>Amazon RDS for PostgreSQL 16"]
  n_SendGrid["SendGrid<br/>SendGrid transactional email (SaaS)"]
  n_Angular_SPA_Host -->|"HTTPS"| n_Django_API
  n_Django_API -->|"TLS/PostgreSQL wire"| n_PostgreSQL
  n_Django_API -->|"HTTPS"| n_SendGrid
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Angular 22 | [ADR-0001](adr/frontend.md) |
| Backend | Django 5.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
