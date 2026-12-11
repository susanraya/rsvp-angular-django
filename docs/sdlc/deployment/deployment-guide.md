# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Angular SPA Host | S3 + CloudFront static hosting (SPA origin) | Static build artifacts | CDN-edge, no app scaling needed | dev |
| Django API | Elastic Beanstalk / small EC2 (API origin) | Python 3.12 + Gunicorn, Django 5.1 | Single small instance, vertical only (low private traffic) | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance, encryption at rest enabled | dev |
| SendGrid | SendGrid transactional email (SaaS) | External API | Managed by provider | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://ped9bd6490465.dshared.amplifyapp.local

**Backend URL:** https://ed9bd6490465.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_ed9bd6490465

**Version:** 33b10aaa4963

**Commit:** `33b10aa`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->
