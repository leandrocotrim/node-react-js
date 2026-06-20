# PRD: Interview Prep Full-Stack Study Project (Node.js + React + GraphQL Apollo)

## Problem Statement

A developer preparing for a senior full-stack engineering interview needs a hands-on reference project that demonstrates mastery across a broad stack: React, Node.js, GraphQL/Apollo, REST, Redux, SSR, responsive design, design patterns, SOLID/DRY/KISS principles, unit testing, CI/CD, monitoring, linting, and 12-factor app delivery. Reading documentation alone does not produce the depth of understanding required to discuss and defend technical choices during a technical interview. The developer needs a real project that forces deliberate application of each skill area.

## Solution

Build a full-stack **Task Board** application (think Kanban/project tracker) that intentionally exercises every topic area from the interview requirements. The application will be architected as two micro-services (a REST API service and a GraphQL API service) with a React + Redux + SSR frontend. Every architectural and implementation decision will be made with interview-readiness in mind: patterns will be named and documented, SOLID violations will be actively avoided, tests will cover business logic, and the delivery pipeline will follow 12-factor and CI/CD principles.

The domain (task boards, columns, cards, users) is simple enough to not distract from the engineering concepts, yet rich enough to exercise real state management, data fetching, auth, and responsive UI work.

---

## User Stories

### React & Frontend

1. As a developer, I want to build a React SPA with functional components and hooks, so that I demonstrate current React idioms over class components.
2. As a developer, I want to implement React Context alongside Redux, so that I can discuss when each tool is appropriate.
3. As a developer, I want to use React Router with nested routes, so that I demonstrate SPA routing patterns.
4. As a developer, I want to create reusable compound components (e.g., `<Modal>`, `<Dropdown>`, `<Card>`), so that I demonstrate the Composite and Decorator structural patterns in React.
5. As a developer, I want to implement custom hooks (`useDebounce`, `useFetch`, `useLocalStorage`), so that I separate concerns and demonstrate functional composition.
6. As a developer, I want to use React.memo, useMemo, and useCallback deliberately, so that I can explain React rendering optimization.
7. As a developer, I want to implement error boundaries, so that I demonstrate resilient component trees.
8. As a developer, I want the UI to be fully responsive using CSS Grid and Flexbox, so that I demonstrate responsive layout mastery without a CSS framework.
9. As a developer, I want to use media queries with relative units (rem, %, vh/vw), so that I demonstrate mobile-first responsive design.
10. As a developer, I want to implement a dark/light theme toggle using CSS custom properties and React context, so that I demonstrate theming patterns.

### Redux & State Management

11. As a developer, I want to use Redux Toolkit (RTK) with slices, so that I demonstrate modern Redux usage.
12. As a developer, I want to implement async thunks for REST data fetching, so that I demonstrate side-effect management in Redux.
13. As a developer, I want to use RTK Query for GraphQL data, so that I demonstrate cache management in state.
14. As a developer, I want to implement a Redux middleware for logging actions, so that I demonstrate the Middleware behavioral pattern.
15. As a developer, I want to use Redux DevTools, so that I demonstrate debugging state in production-like workflows.
16. As a developer, I want to normalize state with `createEntityAdapter`, so that I demonstrate efficient state shape design.

### Node.js / REST API (Express)

17. As a developer, I want to build a REST API with Express following RESTful conventions (resources, HTTP verbs, status codes), so that I demonstrate REST design mastery.
18. As a developer, I want to implement Express middleware for auth (JWT), error handling, request validation, and logging, so that I demonstrate the Chain of Responsibility behavioral pattern.
19. As a developer, I want to structure the Express app using a layered architecture (routes → controllers → services → repositories), so that I demonstrate Separation of Concerns.
20. As a developer, I want to apply the Repository pattern to abstract data access, so that I demonstrate the structural pattern and testability benefits.
21. As a developer, I want to implement a Factory pattern for creating different types of notifications, so that I demonstrate the Creational pattern.
22. As a developer, I want to apply the Observer/Event Emitter pattern for domain events (e.g., task assigned → notify), so that I demonstrate the Behavioral pattern in Node.js.
23. As a developer, I want to use the Singleton pattern for the database connection pool, so that I demonstrate resource management.
24. As a developer, I want the Express API to validate incoming payloads with a schema library (e.g., Zod or Joi), so that I demonstrate defensive input handling.
25. As a developer, I want to version the REST API (`/api/v1/`), so that I demonstrate API lifecycle management.

### GraphQL / Apollo

26. As a developer, I want to build a GraphQL API with Apollo Server, so that I demonstrate query/mutation/subscription design.
27. As a developer, I want to implement DataLoader for N+1 query batching, so that I demonstrate GraphQL performance awareness.
28. As a developer, I want to define custom scalars (e.g., `DateTime`, `UUID`), so that I demonstrate GraphQL type system depth.
29. As a developer, I want to implement GraphQL subscriptions over WebSocket, so that I demonstrate real-time data patterns.
30. As a developer, I want to use Apollo Client on the frontend with `useQuery` and `useMutation`, so that I demonstrate end-to-end Apollo integration.
31. As a developer, I want to implement Apollo Client cache policies (cache-first, network-only), so that I can discuss caching trade-offs.
32. As a developer, I want to use GraphQL fragments for shared field selections, so that I demonstrate DRY in GraphQL.
33. As a developer, I want to implement field-level authorization in GraphQL resolvers, so that I demonstrate security patterns.
34. As a developer, I want to document the GraphQL schema with descriptions, so that I demonstrate schema-as-documentation thinking.

### JavaScript Paradigms

35. As a developer, I want to implement a task pipeline using functional composition (`pipe`/`compose`), so that I demonstrate the functional paradigm.
36. As a developer, I want to implement domain entities as classes with encapsulation and inheritance, so that I demonstrate the OO paradigm.
37. As a developer, I want to use immutable data patterns (spread, `Object.freeze`, Immer), so that I demonstrate functional immutability.
38. As a developer, I want to use higher-order functions (`map`, `filter`, `reduce`) throughout business logic, so that I demonstrate functional fluency.
39. As a developer, I want to implement Promises and async/await correctly with error handling, so that I demonstrate async mastery.
40. As a developer, I want to use ES modules (ESM) consistently across the project, so that I demonstrate modern JS module system knowledge.

### Design Patterns (named and documented)

41. As a developer, I want a `PATTERNS.md` file that maps each implemented pattern to the file where it's used, so that I can quickly reference and explain patterns in an interview.
42. As a developer, I want to implement the Strategy pattern for sorting/filtering tasks, so that I demonstrate a behavioral pattern applied to a real problem.
43. As a developer, I want to implement the Decorator pattern for response transformation middleware, so that I demonstrate structural patterns in Express.
44. As a developer, I want to implement the Builder pattern for constructing complex query objects, so that I demonstrate a creational pattern in a practical context.
45. As a developer, I want to implement the Facade pattern over the data access layer, so that I demonstrate simplifying complex subsystems.

### Unit Testing

46. As a developer, I want to use Jest as the test runner across all packages, so that I demonstrate consistent testing tooling.
47. As a developer, I want unit tests for all service-layer business logic, so that I demonstrate testing at the right abstraction level.
48. As a developer, I want to use React Testing Library for component tests, so that I demonstrate testing behavior over implementation.
49. As a developer, I want to use `msw` (Mock Service Worker) to mock API calls in frontend tests, so that I demonstrate realistic frontend test isolation.
50. As a developer, I want to write tests for Redux slices and selectors, so that I demonstrate state management testing.
51. As a developer, I want to write GraphQL resolver tests using Apollo Server's test utilities, so that I demonstrate API layer testing.
52. As a developer, I want to achieve meaningful test coverage on core modules (not 100% coverage theater), so that I can discuss coverage strategy intelligently.
53. As a developer, I want to implement test doubles (stubs, spies, mocks) and be able to explain when each is appropriate, so that I demonstrate testing vocabulary.

### SSR (Server-Side Rendering)

54. As a developer, I want to implement SSR for the React app using Next.js or a custom Express + React setup, so that I demonstrate SSR knowledge.
55. As a developer, I want to implement `getServerSideProps` (or equivalent) for data fetching at render time, so that I demonstrate SSR data patterns.
56. As a developer, I want to discuss hydration and its pitfalls, so that I demonstrate deep SSR understanding.
57. As a developer, I want to implement static generation for public pages and SSR for authenticated pages, so that I demonstrate hybrid rendering strategies.

### Microservices Architecture

58. As a developer, I want to separate the REST service and GraphQL service into independent Node.js processes, so that I demonstrate microservice decomposition.
59. As a developer, I want each service to have its own `package.json` and be runnable independently, so that I demonstrate service autonomy.
60. As a developer, I want to implement inter-service communication via HTTP (REST calls), so that I demonstrate synchronous microservice communication.
61. As a developer, I want to document service boundaries and responsibilities in an architecture diagram, so that I can explain microservice trade-offs.
62. As a developer, I want each service to have its own health-check endpoint (`/health`), so that I demonstrate operational readiness patterns.

### CI/CD (GitLab CI)

63. As a developer, I want a `.gitlab-ci.yml` with stages: lint → test → build → deploy, so that I demonstrate a complete CI pipeline.
64. As a developer, I want the pipeline to fail fast on lint errors before running tests, so that I demonstrate efficient CI design.
65. As a developer, I want Docker build and push stages in the pipeline, so that I demonstrate containerized delivery.
66. As a developer, I want environment-specific deploy jobs (staging vs production) using GitLab environments, so that I demonstrate deployment promotion.
67. As a developer, I want the CI pipeline to publish test coverage reports as GitLab artifacts, so that I demonstrate CI observability.

### Monitoring

68. As a developer, I want to integrate Prometheus metrics (`prom-client`) into both Node.js services, so that I demonstrate performance monitoring instrumentation.
69. As a developer, I want to expose a `/metrics` endpoint on each service, so that I demonstrate standard metrics exposition.
70. As a developer, I want to implement structured logging (JSON logs via `winston` or `pino`), so that I demonstrate log aggregation readiness.
71. As a developer, I want to integrate Sentry (or equivalent) for error tracking, so that I demonstrate error monitoring.
72. As a developer, I want to track custom business metrics (e.g., tasks created per minute), so that I demonstrate beyond-default monitoring thinking.

### ESLint & Code Quality

73. As a developer, I want ESLint configured with `eslint-config-airbnb` or equivalent strict ruleset, so that I demonstrate code quality enforcement.
74. As a developer, I want ESLint rules for React hooks (`eslint-plugin-react-hooks`), so that I demonstrate hooks-specific linting.
75. As a developer, I want Prettier integrated with ESLint for consistent formatting, so that I demonstrate toolchain integration.
76. As a developer, I want a pre-commit hook (via Husky + lint-staged) to run ESLint before commits, so that I demonstrate local quality gates.

### 12-Factor App / PaaS Delivery

77. As a developer, I want all configuration (DB URLs, API keys, ports) via environment variables, never hardcoded, so that I demonstrate 12-factor Factor III.
78. As a developer, I want a `.env.example` file documenting all required env vars, so that I demonstrate 12-factor onboarding.
79. As a developer, I want the app to be stateless (no local file state between requests), so that I demonstrate 12-factor Factor VI.
80. As a developer, I want logs written to stdout/stderr only, so that I demonstrate 12-factor Factor XI.
81. As a developer, I want each service containerized with Docker, so that I demonstrate 12-factor Factor X (dev/prod parity).
82. As a developer, I want a `docker-compose.yml` for local development that mirrors the production topology, so that I demonstrate environment parity.

---

## Implementation Decisions

### Monorepo Structure
- Use a monorepo with workspaces (`npm workspaces` or `pnpm workspaces`) with packages: `packages/api-rest`, `packages/api-graphql`, `packages/frontend`, `packages/shared`.
- `packages/shared` holds domain types, validation schemas, and utilities shared across services.

### Data Store
- Use PostgreSQL for persistence (via `pg` or Prisma ORM). Prisma preferred — it generates types, making type-safety demonstrations easier.
- Each service owns its own schema namespace, even if using the same DB in development. In production discussion, they would use separate DB instances.

### Auth Strategy
- JWT-based auth. The REST service issues tokens; the GraphQL service validates them via the same secret. Demonstrates stateless auth across microservices.
- No OAuth in scope — keep auth simple to focus on the engineering concepts.

### Frontend Rendering
- Use Next.js for the frontend. It provides SSR, static generation, and file-based routing out of the box, allowing focus on demonstrating SSR concepts rather than configuring a custom setup.
- Apollo Client for GraphQL, Redux Toolkit for local/async state.

### Design Patterns — Explicit Mapping
- **Factory**: `NotificationFactory` in REST service creates Email/Push/In-App notification objects.
- **Singleton**: DB connection pool instance.
- **Builder**: `TaskQueryBuilder` for constructing filtered/paginated queries.
- **Observer**: Node.js `EventEmitter` for domain events (`TaskAssigned`, `BoardUpdated`).
- **Strategy**: Pluggable sort strategies for task lists (`SortByDueDate`, `SortByPriority`).
- **Repository**: `TaskRepository`, `UserRepository` abstract all DB calls.
- **Decorator**: Express middleware that wraps responses with metadata (request ID, timing).
- **Facade**: `BoardService` exposes a simple interface over `TaskRepository` + `UserRepository` + `NotificationFactory`.
- **Composite**: React `<Board>` → `<Column>` → `<Card>` component tree.
- **Middleware/Chain of Responsibility**: Express middleware chain (auth → validate → handle → error).

### SOLID Application Points
- **SRP**: Each Express controller handles one resource; each service has one domain responsibility.
- **OCP**: Sort strategies implement a `ISortStrategy` interface; new strategies don't modify existing code.
- **LSP**: All repository classes implement a base `IRepository<T>` interface.
- **ISP**: GraphQL resolvers split into `Query`, `Mutation`, `Subscription` resolver maps — no monolithic resolver object.
- **DIP**: Services depend on repository interfaces, not concrete classes; concrete implementations are injected.

### GraphQL Schema Design
- Schema-first approach using SDL (`.graphql` files).
- Separate schema files per domain (users, boards, tasks).
- Subscriptions via `graphql-ws` over WebSocket.

### Testing Strategy
- Unit: pure functions, service methods (with mocked repositories), Redux selectors, React components.
- Integration: skipped for scope (would require running DB). Discuss in interview as the next layer.
- No end-to-end tests in scope.

### CI/CD Pipeline Stages
```
lint → unit-test → build-docker → deploy-staging → deploy-production (manual)
```
- Each stage runs in a Docker container.
- Coverage threshold enforced (e.g., 70% lines on service packages).

### Monitoring Stack Decision
- `prom-client` for Prometheus metrics on both services.
- `pino` for JSON structured logging (fast, Node.js-native).
- Sentry SDK for error capture.
- No full Grafana/Prometheus server in local dev — metrics endpoint is sufficient to demonstrate the pattern.

---

## Testing Decisions

**What makes a good test here:**
- Tests verify *behavior* (given input X, output is Y), not *implementation* (function called N times with specific args).
- Tests are isolated: no network calls, no real DB. Use dependency injection + mocks at service boundaries.
- Tests serve as living documentation of domain rules.

**Modules to test:**
- All service classes in `api-rest` and `api-graphql` (the core business logic layer).
- All Redux slices, reducers, selectors, and async thunks.
- All React components that contain logic (avoid testing purely presentational components).
- All utility functions in `packages/shared`.
- `NotificationFactory`, sort strategies, `TaskQueryBuilder` (pattern implementations).

**Prior art / references:**
- React Testing Library docs for component test patterns.
- RTK docs for testing slices.
- Apollo Server testing utilities for resolver tests.
- `msw` for mocking REST/GraphQL in frontend tests.

---

## Out of Scope

- Full production deployment to a real cloud provider.
- OAuth/SSO authentication.
- Real-time collaboration beyond subscriptions demo.
- Mobile native app.
- Accessibility (a11y) beyond semantic HTML.
- Internationalization (i18n).
- Performance testing / load testing.
- End-to-end (E2E) tests (Cypress/Playwright).
- Full Grafana + Prometheus server setup (metrics endpoint is sufficient for study purposes).
- Kubernetes/Helm deployment configuration (Docker Compose is sufficient scope).

---

## Further Notes

- Every pattern, principle, and architectural decision should have a short inline comment in the code or a companion `PATTERNS.md` entry explaining *why* the pattern was chosen — this is the interview preparation artifact.
- The project is intentionally over-engineered for its domain (a simple task board). That is the point: the domain is a vehicle for demonstrating engineering concepts at depth.
- Portuguese and English documentation are both acceptable; use whichever is clearer for a given concept.
- The `PATTERNS.md` file is a first-class deliverable — interviewers often ask "show me an example of X in your code" and this file is the answer map.
- Study priority order (based on typical interview weight): React + Redux → JavaScript paradigms → SOLID/patterns → GraphQL/Apollo → Testing → REST/Express → SSR → CI/CD → Monitoring → 12-factor.
