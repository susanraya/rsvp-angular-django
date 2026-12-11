<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Azure
- GCP

## Decision Outcome

Chosen option: AWS, because Approved stack; small CloudFront+S3 for the SPA, a small compute instance for the API and RDS for the database scale down to inexpensive capacity for a private low-traffic audience, with outbound email via SendGrid.

## Consequences

AWS has more moving parts than a single PaaS, but each piece can run at its smallest tier (NFR-012).
<!-- sdlc:auto:end adr -->