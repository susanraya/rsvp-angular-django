<!-- sdlc:auto:start adr -->
# ADR-0001: Use Angular 22 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Angular 22
- React
- Vue

## Decision Outcome

Chosen option: Angular 22, because Approved stack; the SPA delivers the organiser dashboard and the public RSVP page as a responsive app on its own origin, reading the API base URL from the injected NEXT_PUBLIC/VITE-equivalent Angular environment variable and storing the Bearer token.

## Consequences

A full SPA framework is heavier than this small UI strictly needs, but it is the approved stack and keeps organiser and guest flows in one responsive codebase (NFR-010).
<!-- sdlc:auto:end adr -->