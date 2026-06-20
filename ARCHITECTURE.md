# Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│                   Client Browser                    │
│                                                     │
│  Next.js Frontend (SSR + SSG)                       │
│  ├── Redux Toolkit (app state)                      │
│  ├── Apollo Client (GraphQL / cache)                │
│  └── React Context (theme)                          │
└────────────┬────────────────────────┬───────────────┘
             │ REST (auth, writes)    │ GraphQL / WS
             ▼                        ▼
┌────────────────────┐   ┌───────────────────────────┐
│  api-rest :3001    │   │  api-graphql :4001         │
│  Express           │   │  Apollo Server 4           │
│  ├── JWT auth      │   │  ├── SDL schema             │
│  ├── Zod validate  │   │  ├── DataLoader             │
│  ├── pino logs     │   │  ├── Subscriptions (WS)    │
│  ├── prom-client   │   │  ├── pino logs             │
│  └── Sentry        │   │  └── prom-client           │
└────────┬───────────┘   └────────────┬──────────────┘
         │                            │
         └──────────┬─────────────────┘
                    ▼
         ┌──────────────────┐
         │  PostgreSQL :5432│
         │  (via Prisma ORM)│
         └──────────────────┘

Packages:
  @taskboard/shared  ── domain types, Zod schemas, FP utils (shared by both services)
  @taskboard/api-rest ─ REST microservice
  @taskboard/api-graphql ─ GraphQL microservice
  @taskboard/frontend ─ Next.js app

Service boundaries:
  - api-rest issues JWTs; api-graphql validates same secret (stateless cross-service auth)
  - Both services connect to the same PostgreSQL DB in dev (separate schemas in prod)
  - No message broker in scope; Observer pattern is in-process only

CI/CD (GitLab):
  lint → test → build-docker → deploy-staging → deploy-production (manual)
```
