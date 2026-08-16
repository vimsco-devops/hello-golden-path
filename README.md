# service-template

The golden path reference service. This is what a developer gets when a
"New Service Request" issue is filed against the platform — a minimal,
already-working Node/Express service with the health endpoints, tests,
Dockerfile, and CI wiring the org's guardrails expect.

## Local development

```bash
npm install
npm test        # node --test
npm run lint     # eslint
npm start        # serves on :8080
```

## Endpoints

- `GET /healthz` — liveness
- `GET /ready` — readiness (also what the progressive-delivery health check polls)
- `GET /api/hello` — replace with your service's real routes

## CI/CD

`.github/workflows/ci.yml` and `cd.yml` are thin callers into the org's
reusable workflows in `platform-org` — see that repo for what actually runs.
