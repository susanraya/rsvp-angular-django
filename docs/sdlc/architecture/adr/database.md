<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack; a unique constraint on (event_id, guest_email) and SELECT FOR UPDATE on the event row make the duplicate and capacity rules hard guarantees even under simultaneous RSVPs (NFR-006).

## Consequences

Relational rigidity is a non-issue here since the data is naturally relational; a managed RDS instance is the only operational overhead.
<!-- sdlc:auto:end adr -->