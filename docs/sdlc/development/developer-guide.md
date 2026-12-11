# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `def3116` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This is a generated two-app repository for a small event RSVP tool (organisers create events, guests RSVP via a public link). The frontend is an Angular 22 app (built with Vite and the Analog plugin) containing every approved screen, currently wired to seeded sample data rather than the live API. The backend is a Django REST Framework service that, at this stage, only exposes a health check endpoint and ships empty models/serializers/urls as a scaffold for the (not-yet-approved) API architecture. The two apps live side by side in one repo and communicate over HTTP, with an OpenAPI-generated TypeScript client on the frontend side once routes exist.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for npm/Vite/Angular 22 tooling)
- Python 3.12
- pip
- Docker and Docker Compose (optional, for the Postgres 16 service in docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. Clone the repository.
2. Backend: cd backend
3. pip install -r requirements.txt
4. python manage.py migrate --run-syncdb   # scaffold has no model yet; this creates tables for any added later
5. python manage.py runserver
6. In a new terminal, Frontend: cd frontend
7. npm install
8. npm run dev
9. Optional: docker-compose up db   # starts the Postgres 16 service defined in docker-compose.yml for local database use
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Vite dev server for the Angular (Analog) frontend. |
| frontend build | `npm run build` | Ahead-of-time compiles Angular components and bundles the app for production. |
| frontend preview | `npm run preview` | Serves the production build locally. |
| backend runserver | `python manage.py runserver` | Runs the Django development server (serves /health and any declared app routes). |
| backend migrate | `python manage.py migrate --run-syncdb` | Creates database tables from models.py (no migration files are used in this scaffold). |
| generate API client | `npm run gen:api` | Exports the backend's OpenAPI schema and regenerates frontend/src/api/schema.ts via openapi-typescript. |
| db (docker) | `docker-compose up db` | Starts the local Postgres 16 container defined in docker-compose.yml. |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `backend/` | Django REST Framework service (project config, app code, tests, Dockerfile). |
| `backend/app` | The generated Django app: models.py, serializers.py, urls.py, api/ (views), currently all empty stubs. |
| `backend/config` | Django project settings, root URL conf (health check + app.urls include), WSGI entry point. |
| `backend/scripts` | export_openapi.py, used to produce the OpenAPI schema consumed by the frontend's gen:api script. |
| `backend/tests` | pytest unit and integration tests (integration/test_health.py exercises the health endpoint). |
| `frontend/` | Angular 22 app (Vite + Analog), approved screens, API client, Playwright e2e tests. |
| `frontend/src` | App source: screens/ (one component per approved screen), app.component.ts (nav/routes), api/ (generated client+schema), lib/ (ui, icons, navigate, screen-base, api helpers). |
| `frontend/e2e` | Playwright acceptance tests and support helpers, run against a locally booted or deployed instance. |
| `.devcontainer` | Dev container configuration for a consistent local development environment. |
| `docker-compose.yml` | Defines the local Postgres 16 database service used during development. |
| `sonar-project.properties` | SonarQube static analysis configuration. |
| `TESTING.md` | Describes the test case sheet / reporting conventions for the platform. |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Frontend: one Angular component per approved screen under src/screens/, named *.component.ts with colocated *.component.spec.ts tests.
- Frontend screens share common building blocks from src/lib/ui.ts, src/lib/icons.ts, and src/lib/screen-base.ts (provides navigate/brand).
- API calls go only through the generated client in src/api/client.ts (produced by npm run gen:api from the backend's OpenAPI schema); no raw fetch calls in screens.
- Session auth token is stored in localStorage (via src/lib/api.ts) and sent as a bearer token ahead of the shared project bearer.
- Backend: one serializer per model (serializers.py) and views grouped under app/api/, one module per architecture component.
- Backend has no migration files; tables are created directly from models.py via `migrate --run-syncdb`.
- Linting/formatting: ESLint + Prettier on the frontend, ruff (check and format) on the backend.
- Test and coverage reports are written to fixed reports/junit paths (and coverage/) for the platform's dashboard to read.
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit | `npm test` | Runs Vitest component tests (TestBed) under src/, with coverage and a JUnit report. |
| frontend e2e | `npm run test:e2e` | Runs Playwright acceptance tests from e2e/, booting the backend and frontend locally unless E2E_BASE_URL is set. |
| frontend e2e browser install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs. |
| frontend lint | `npm run lint` | Runs ESLint over the frontend; this gate must stay green during development. |
| backend tests | `pytest` | Runs backend unit and integration tests (e.g. the /health check) with a JUnit report. |
| backend lint | `ruff check .` | Lints the backend Python code. |
| backend format | `ruff format .` | Formats the backend Python code. |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend can't reach the backend API. | Ensure the backend is running (python manage.py runserver) on http://localhost:8000, which is the default VITE_API_BASE_URL fallback used in src/lib/api.ts, or set VITE_API_BASE_URL to point elsewhere. |
| `npm run gen:api` fails to find a Python interpreter. | The script uses .venv/bin/python by default; create a backend virtualenv at backend/.venv or set the PYTHON environment variable to your interpreter before running the command. |
| Playwright e2e tests fail to start the backend. | The webServer config runs `.venv/bin/python manage.py migrate --run-syncdb` then `runserver` from backend/; make sure a virtualenv exists there with requirements.txt installed, or set E2E_BASE_URL to test against an already-deployed instance instead. |
| Backend has no data model or endpoints beyond /health. | This is expected: the scaffold ships with empty models.py, serializers.py, and urls.py until an architecture is approved; add models/serializers/views there and run `migrate --run-syncdb` to create tables. |
| Local Postgres container won't connect. | Run `docker-compose up db` and confirm it reports healthy via `pg_isready`; the service listens on port 5432 with database/user `app` and a password set in docker-compose.yml (replace the default with <database-password> for anything beyond local use). |
<!-- sdlc:auto:end troubleshooting -->
