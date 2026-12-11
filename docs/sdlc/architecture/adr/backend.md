<!-- sdlc:auto:start adr -->
# ADR-0002: Use Django 5.1 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Django 5.1
- FastAPI
- Express

## Decision Outcome

Chosen option: Django 5.1, because Approved stack; Django plus DRF gives auth, ORM-level transactions and validation, enforcing event ownership, capacity locking and the per-event unique rule in one place.

## Consequences

Django's defaults lean to cookie sessions, but here authentication is implemented as opaque token sessions returned in the body because the SPA and API are separate origins.
<!-- sdlc:auto:end adr -->