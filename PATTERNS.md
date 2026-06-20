# PATTERNS.md — Interview Answer Map

Every design pattern, SOLID principle, and architectural decision implemented in this project, mapped to the exact file. Use this during interviews when asked "show me an example of X."

---

## Design Patterns

### Creational

#### Factory
**File:** `packages/api-rest/src/domain/notifications/NotificationFactory.js`
**What it does:** Creates `EmailNotification`, `PushNotification`, or `InAppNotification` based on a type string. Callers never `new` a notification class directly.
**Interview talking point:** "OCP applies here — to add SMS notifications I add a new class and one case in the factory. Zero changes to existing code."

#### Singleton
**File:** `packages/api-rest/src/infrastructure/database/prisma.js` (and same in `api-graphql`)
**What it does:** One `PrismaClient` instance per Node.js process. Node module caching makes this natural but the code makes the intent explicit.
**Interview talking point:** "Connection pool exhaustion is a real production incident. Singleton prevents each request from opening a new connection pool."

#### Builder
**File:** `packages/api-rest/src/application/builders/TaskQueryBuilder.js`
**What it does:** Constructs Prisma query objects step-by-step with a fluent interface. `new TaskQueryBuilder().byColumn('x').overdueOnly().paginate(2,10).build()`.
**Interview talking point:** "Replaces a 8-parameter function with a readable chain. Easy to add new filter methods without touching callers."

---

### Structural

#### Repository
**Files:** `packages/api-rest/src/domain/repositories/IRepository.js`, `TaskRepository.js`, `UserRepository.js`, `BoardRepository.js`
**What it does:** `IRepository` defines the interface. All Prisma calls are behind this boundary. Services import `IRepository`, not `@prisma/client`.
**Interview talking point:** "DIP in action. In tests I inject a stub repository — no database required. If we switch from Prisma to a different ORM, only the repository files change."

#### Decorator
**File:** `packages/api-rest/src/interfaces/http/middleware/responseDecorator.middleware.js`
**What it does:** Wraps `res.json()` to add `requestId` and `durationMs` to every response. Controllers call `res.json(data)` normally — decorator is transparent.
**Interview talking point:** "Cross-cutting concerns (request tracing, timing) don't belong in controllers. The decorator adds them without modifying 20 controllers."

#### Facade
**File:** `packages/api-rest/src/application/services/BoardService.js`
**What it does:** `BoardService` hides `BoardRepository`, `UserRepository`, `NotificationFactory`, and `domainEvents` behind a simple API. Controllers call one method.
**Interview talking point:** "Controllers don't need to know about notifications or domain events. The facade encapsulates that complexity."

#### Composite
**Files:** `packages/frontend/src/components/Board/Board.jsx` → `Column/Column.jsx` → `Card/Card.jsx`
**What it does:** React component tree where `Board` renders `Column`s which render `Card`s. Each can be used standalone.
**Interview talking point:** "Classic composite in React. The tree can be arbitrarily deep; each node handles only its own concern."

---

### Behavioral

#### Observer (Event Emitter)
**Files:** `packages/api-rest/src/infrastructure/events/eventEmitter.js`, `src/index.js` (listeners)
**What it does:** `domainEvents` is a Node.js `EventEmitter`. `TaskService` emits `task:created`. The notification listener in `index.js` reacts. Neither knows about the other.
**Interview talking point:** "Loose coupling between business logic and side effects. TaskService doesn't import NotificationFactory — it just emits an event."

#### Strategy
**Files:** `packages/api-rest/src/application/strategies/ISortStrategy.js`, `SortByDueDate.js`, `SortByPriority.js`
**What it does:** `TaskService` accepts any `ISortStrategy`. Swap strategies at runtime without changing `TaskService`.
**Interview talking point:** "OCP in practice. A new `SortByTitle` strategy is one new file. `TaskService` never changes. This is why strategy is the canonical OCP example."

#### Chain of Responsibility (Express Middleware)
**Files:** `packages/api-rest/src/interfaces/http/middleware/`
  - `auth.middleware.js` → authenticates JWT
  - `validate.middleware.js` → validates body/query
  - `responseDecorator.middleware.js` → decorates response
  - `error.middleware.js` → handles all errors
**What it does:** Each middleware either handles the request or calls `next()`. The chain: `pino-http → responseDecorator → auth → validate → controller → error`.
**Interview talking point:** "Same pattern as a linked list of handlers. Adding a new concern (e.g., rate limiting) is one new middleware — no changes to existing links."

#### Middleware (Redux)
**File:** `packages/frontend/src/store/middleware/logger.js`
**What it does:** Redux middleware intercepts every dispatched action. Same `store => next => action` pattern as Redux's own middleware — identical to Express's `req, res, next`.
**Interview talking point:** "The Middleware pattern in Redux is the Chain of Responsibility pattern. I can demo both in the same project and explain they're the same concept in different contexts."

---

## SOLID Principles

### Single Responsibility Principle (SRP)
- `AuthService` — only authentication, nothing else
- `TaskService` — only task business logic
- `AuthController` — only HTTP parsing → service call → respond
- Each Express route file handles one resource

### Open/Closed Principle (OCP)
- Sort strategies: add `SortByTitle` without modifying `TaskService`
- `NotificationFactory`: add `SmsNotification` without modifying the factory `create()` method — just a new class + one map entry
- `Priority` enum: add new values without `switch` statement changes

### Liskov Substitution Principle (LSP)
- All repository classes extend `IRepository` and can be substituted (test stubs pass the same interface)
- All sort strategies extend `ISortStrategy` and are substitutable

### Interface Segregation Principle (ISP)
- GraphQL resolvers split: `Query`, `Mutation`, `Subscription` are separate objects — no monolithic resolver
- Context: resolvers pick only `{ prisma, loaders, user }` — not one giant object
- `IRepository` interface is narrow (5 methods) — repositories implement exactly what they need

### Dependency Inversion Principle (DIP)
- `TaskService` depends on `IRepository` (abstraction), not `TaskRepository` (concretion)
- `BoardService` receives `boardRepository` and `userRepository` via constructor injection
- This is what makes unit testing without a database possible

---

## Software Practices

### DRY (Don't Repeat Yourself)
- GraphQL fragments in `packages/frontend/src/graphql/fragments/` — `TASK_FIELDS` reused across 3 operations
- `IRepository` — common CRUD interface, no duplication per-repository
- `@taskboard/shared` package — domain types and Zod schemas shared between two services

### KISS (Keep It Simple, Stupid)
- `config/index.js` — no config libraries, just `process.env`
- Auth: JWT only, no OAuth, no session store
- DB: Prisma handles migrations; no raw SQL unless needed

### SoC (Separation of Concerns)
- Layers: routes → controllers → services → repositories (each layer has one job)
- CSS Modules: styles live next to components, not in global stylesheets
- `ThemeContext` for UI state, Redux for app/domain state — different tools for different concerns

### TDA (Tell Don't Ask)
- `task.assign(userId)` — tell the task to assign itself, don't ask for `task.assigneeId` and set it externally
- `board.addColumn(col)` — tell the board to add, not `board.columns.push(col)`

---

## Architecture Decisions

### Microservices
**Two services:** `api-rest` (auth + CRUD) and `api-graphql` (read-heavy + subscriptions).
**Boundary:** REST issues JWTs; GraphQL validates them with the same secret — stateless auth crossing service boundaries.
**Trade-off:** Network hop between services adds latency. In a real system you'd also add an API gateway and service discovery.

### SSR Strategy (Next.js)
- **SSG** (`getStaticProps`): public pages (landing, login) — built once, served from CDN
- **SSR** (`getServerSideProps`): authenticated pages (boards, board detail) — rendered per-request with user data
- **Hydration pitfall:** `localStorage` / `window` unavailable during SSR. The anti-flash script in `_document.js` sets `data-theme` before React hydrates to prevent a style flash.

### GraphQL vs REST
- REST used for auth and write operations (well-understood, cacheable at HTTP level)
- GraphQL used for complex reads (board with columns+tasks in one query, subscriptions for real-time)
- Apollo DataLoader: eliminates N+1 on `Task.assignee` — 20 tasks → 1 DB query, not 20

### State Management (Redux vs Context)
- **Redux (RTK):** app state shared across routes (auth token, tasks, boards) — normalized with `createEntityAdapter`
- **Context (ThemeContext):** UI-only state that doesn't belong in the global store — avoids Redux overhead for theme
- **Apollo Cache:** server state (GraphQL data) — `cache-and-network` for boards page, `cache-first` for detail pages

### 12-Factor Compliance
| Factor | Implementation |
|--------|----------------|
| III Config | All config via `process.env`, documented in `.env.example` |
| VI Processes | Services are stateless — no local file writes between requests |
| IX Disposability | Graceful shutdown in `api-rest/src/index.js` (SIGTERM handler) |
| X Dev/Prod Parity | `docker-compose.yml` mirrors production topology |
| XI Logs | `pino` writes JSON to stdout; no file transports |

---

## Testing Strategy

**Rule:** Tests verify behavior, not implementation. Tests should read like specifications.

```
Unit (no I/O):
  - Service methods with injected stub repositories
  - Redux reducers and selectors
  - Utility functions (fp.js)
  - Domain entities (Task.isOverdue, User.isAdmin)

Component (jsdom):
  - React components with @testing-library/react
  - Apollo queries mocked with MockedProvider
  - No testing of CSS, only behavior

Test doubles used in this project:
  - Stub: makeRepoStub() — returns hardcoded values, no behaviour
  - Mock: jest.fn() — records calls for assertion
  - Spy: jest.spyOn() — wraps real implementation, records calls
```

**Coverage target:** 70% lines on service packages. 100% is theater — test the paths that matter.
