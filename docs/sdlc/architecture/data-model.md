# Data Model

<!-- sdlc:auto:start entities -->
### organiser

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| email | citext unique | False | — | False |
| password_hash | varchar | False | — | False |
| created_at | timestamptz | False | — | False |

### session_token

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| key | varchar | True | — | False |
| organiser_id | bigint | False | organiser.id | False |
| created_at | timestamptz | False | — | False |
| last_used_at | timestamptz | False | — | False |

### event

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| organiser_id | bigint | False | organiser.id | False |
| name | varchar | False | — | False |
| event_date | date | False | — | False |
| place | varchar | False | — | False |
| max_guests | integer | False | — | False |
| public_token | uuid unique | False | — | False |
| is_cancelled | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### rsvp

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | bigint | True | — | False |
| event_id | bigint | False | event.id | False |
| guest_name | varchar | False | — | False |
| guest_email | citext | False | — | False |
| confirmation_sent | boolean | False | — | False |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| organiser | event | one-to-many |
| organiser | session_token | one-to-many |
| event | rsvp | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  organiser {
    bigint id PK
    citext_unique email
    varchar password_hash
    timestamptz created_at
  }
  session_token {
    varchar key PK
    bigint organiser_id FK
    timestamptz created_at
    timestamptz last_used_at
  }
  event {
    bigint id PK
    bigint organiser_id FK
    varchar name
    date event_date
    varchar place
    integer max_guests
    uuid_unique public_token
    boolean is_cancelled
    timestamptz created_at
  }
  rsvp {
    bigint id PK
    bigint event_id FK
    varchar guest_name
    citext guest_email
    boolean confirmation_sent
    timestamptz created_at
  }
  organiser ||--o{ event : "one-to-many"
  organiser ||--o{ session_token : "one-to-many"
  event ||--o{ rsvp : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
