# TaskBoard — Projeto de Estudo Full-Stack

Projeto de estudo para preparação de entrevista técnica sênior. O domínio é simples (um quadro Kanban), mas a engenharia é intencional: cada decisão arquitetural existe para demonstrar um conceito específico, não porque o domínio exige.

> **Objetivo:** Ter código real para mostrar e explicar em entrevista, não apenas memorizar definições.

O arquivo [`PATTERNS.md`](./PATTERNS.md) mapeia cada padrão implementado ao arquivo exato, com o "talking point" de entrevista pronto.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Frontend | Next.js 14, React 18, Redux Toolkit, Apollo Client |
| API REST | Node.js, Express 4, JWT, Zod, Prisma |
| API GraphQL | Apollo Server 4, graphql-ws (subscriptions), DataLoader |
| Banco de dados | PostgreSQL 16 (via Prisma ORM) |
| Testes | Jest, React Testing Library, msw |
| Qualidade | ESLint (airbnb), Prettier, Husky, lint-staged |
| Observabilidade | pino (logs), prom-client (métricas), Sentry (erros) |
| Entrega | Docker, docker-compose, GitLab CI |

---

## Estrutura do Monorepo

```
taskboard/
├── packages/
│   ├── shared/          # Tipos de domínio, schemas Zod, utilitários FP
│   ├── api-rest/        # Microsserviço REST (Express + JWT)
│   ├── api-graphql/     # Microsserviço GraphQL (Apollo Server)
│   └── frontend/        # Aplicação Next.js (SSR + SSG)
├── PATTERNS.md          # Mapa de padrões → arquivos → talking points
├── ARCHITECTURE.md      # Diagrama da topologia de serviços
├── PRD.md               # Requisitos e decisões de implementação
├── docker-compose.yml   # Ambiente local completo
└── .gitlab-ci.yml       # Pipeline CI/CD
```

---

## Pacotes

### `packages/shared`

Código compartilhado entre os dois serviços de backend. Nenhum serviço duplica tipos ou validações.

```
src/
├── types/domain.js        # Entidades OO: Task, Board, Column, User, Priority
├── schemas/
│   ├── task.schema.js     # Zod: CreateTaskSchema, UpdateTaskSchema, TaskQuerySchema
│   ├── user.schema.js     # Zod: RegisterSchema, LoginSchema
│   └── board.schema.js    # Zod: CreateBoardSchema, CreateColumnSchema
└── utils/
    ├── fp.js              # pipe, compose, curry, memoize, groupBy, pipeAsync
    └── validation.js      # validate(), validateOrThrow()
```

**Conceitos demonstrados:** paradigma OO (classes com encapsulamento, herança), paradigma funcional (pipe/compose/curry/memoize), imutabilidade, Zod para validação declarativa.

---

### `packages/api-rest`

Microsserviço Express responsável por autenticação (emite JWTs) e operações CRUD.

```
src/
├── config/index.js                          # 12-factor: config via process.env
├── infrastructure/
│   ├── database/prisma.js                   # PADRÃO: Singleton
│   ├── events/eventEmitter.js               # PADRÃO: Observer (EventEmitter)
│   ├── logging/logger.js                    # pino — logs para stdout (12-factor XI)
│   └── monitoring/metrics.js               # prom-client — métricas Prometheus
├── domain/
│   ├── repositories/
│   │   ├── IRepository.js                   # Interface (SOLID: DIP + LSP)
│   │   ├── TaskRepository.js
│   │   ├── BoardRepository.js
│   │   └── UserRepository.js
│   └── notifications/
│       └── NotificationFactory.js           # PADRÃO: Factory
├── application/
│   ├── services/
│   │   ├── AuthService.js                   # JWT: register, login, verifyToken
│   │   ├── TaskService.js                   # Regras de negócio de tarefas
│   │   └── BoardService.js                  # PADRÃO: Facade
│   ├── strategies/
│   │   ├── ISortStrategy.js                 # PADRÃO: Strategy (interface)
│   │   ├── SortByDueDate.js
│   │   └── SortByPriority.js
│   └── builders/
│       └── TaskQueryBuilder.js              # PADRÃO: Builder
├── interfaces/http/
│   ├── middleware/
│   │   ├── auth.middleware.js               # PADRÃO: Chain of Responsibility
│   │   ├── validate.middleware.js
│   │   ├── responseDecorator.middleware.js  # PADRÃO: Decorator
│   │   └── error.middleware.js
│   ├── controllers/                         # SRP: só parse req → service → respond
│   └── routes/v1/                           # API versionada: /api/v1/
└── prisma/schema.prisma                     # Schema do banco
```

**Endpoints REST:**

| Método | Rota | Auth | Descrição |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | — | Cria conta |
| `POST` | `/api/v1/auth/login` | — | Retorna JWT |
| `GET` | `/api/v1/auth/me` | ✓ | Usuário autenticado |
| `GET` | `/api/v1/boards` | ✓ | Lista boards do usuário |
| `POST` | `/api/v1/boards` | ✓ | Cria board |
| `GET` | `/api/v1/boards/:id` | ✓ | Board com colunas e tarefas |
| `PATCH` | `/api/v1/boards/:id` | ✓ | Atualiza board |
| `DELETE` | `/api/v1/boards/:id` | ✓ | Remove board |
| `GET` | `/api/v1/tasks` | ✓ | Lista tarefas (filtros + paginação) |
| `POST` | `/api/v1/tasks` | ✓ | Cria tarefa |
| `PATCH` | `/api/v1/tasks/:id` | ✓ | Atualiza tarefa |
| `DELETE` | `/api/v1/tasks/:id` | ✓ | Remove tarefa |
| `GET` | `/health` | — | Health check |
| `GET` | `/metrics` | — | Métricas Prometheus |

---

### `packages/api-graphql`

Microsserviço Apollo Server 4 com schema SDL, DataLoader, subscriptions via WebSocket e autorização por campo.

```
src/
├── schema/
│   ├── scalars.graphql    # DateTime, UUID (custom scalars)
│   ├── user.graphql
│   ├── board.graphql
│   └── task.graphql       # Query, Mutation, Subscription
├── resolvers/
│   ├── queries/           # SOLID ISP: separados por domínio
│   ├── mutations/
│   ├── subscriptions/     # taskUpdated com filtro por boardId
│   └── index.js           # Task.assignee (DataLoader), Task.isOverdue (computed)
├── dataloaders/
│   └── userLoader.js      # Resolve N+1: 20 tarefas → 1 query no banco
├── context/index.js        # buildContext, requireAuth, requireAdmin
└── infrastructure/        # Singleton Prisma, pino, prom-client
```

**Operações GraphQL principais:**

```graphql
# Queries
tasks(columnId, assigneeId, priority, page, limit): TaskPage!
task(id): Task
boards: [Board!]!
board(id): Board
me: User

# Mutations
createTask(input): Task!
updateTask(id, input): Task!
deleteTask(id): Boolean!
createBoard(input): Board!

# Subscriptions
taskUpdated(boardId): Task!   # tempo real via WebSocket
```

---

### `packages/frontend`

Next.js com SSR para páginas autenticadas, SSG para páginas públicas, Redux Toolkit para estado da aplicação, Apollo Client para dados GraphQL, e tema dark/light via CSS custom properties.

```
src/
├── pages/
│   ├── index.js          # SSG — landing pública, buildTime via getStaticProps
│   ├── login.js          # SSG — formulário de login
│   └── boards/
│       ├── index.js      # SSR — lista de boards, getServerSideProps com JWT
│       └── [id].js       # SSR — board específico com colunas e tarefas
├── components/
│   ├── Board/            # PADRÃO: Composite root — useQuery + useSubscription
│   ├── Column/           # useMemo para sort de tarefas
│   ├── Card/             # React.memo — otimização de re-render
│   ├── Modal/            # useCallback + useEffect — gerencia tecla Escape
│   ├── ErrorBoundary/    # Único uso legítimo de class component
│   └── ThemeToggle/      # Consome ThemeContext
├── hooks/
│   ├── useDebounce.js    # Cancela timer no cleanup do useEffect
│   ├── useFetch.js       # Wrapper fetch com loading/error/data
│   └── useLocalStorage.js # SSR-safe: verifica typeof window
├── store/
│   ├── index.js          # configureStore com loggerMiddleware
│   ├── middleware/logger.js  # PADRÃO: Middleware (mesmo conceito do Express)
│   └── slices/
│       ├── authSlice.js  # login/register com createAsyncThunk
│       ├── taskSlice.js  # createEntityAdapter — estado normalizado O(1)
│       └── boardSlice.js
├── graphql/
│   ├── client.js         # ApolloClient: HTTP + WebSocket split link
│   ├── fragments/        # DRY: TASK_FIELDS reusado em 3 operações
│   ├── queries/
│   └── mutations/
├── context/
│   └── ThemeContext.js   # Context vs Redux: estado de UI, não de app
└── styles/
    ├── variables.css     # CSS custom properties — tokens do design
    └── globals.css       # Reset + layout CSS Grid + media queries responsivos
```

---

## Pré-requisitos

- Node.js >= 18
- npm >= 9
- Docker e docker-compose (para rodar tudo junto)
- PostgreSQL 16 (se quiser rodar sem Docker)

---

## Como Rodar

### Opção 1 — Docker Compose (recomendado)

Sobe PostgreSQL + api-rest + api-graphql + frontend com um comando:

```bash
# Clone e entre no projeto
cd taskboard

# Copie as variáveis de ambiente
cp .env.example .env

# Sobe tudo
docker-compose up --build

# Serviços disponíveis:
# Frontend:    http://localhost:3000
# API REST:    http://localhost:3001
# API GraphQL: http://localhost:4001/graphql
# PostgreSQL:  localhost:5432
```

Para rodar em background:

```bash
docker-compose up -d --build
docker-compose logs -f api-rest      # acompanhar logs de um serviço
docker-compose down                  # parar tudo
docker-compose down -v               # parar e remover volumes (limpa o banco)
```

---

### Opção 2 — Rodar cada serviço manualmente

#### 1. Instalar dependências (raiz do monorepo)

```bash
npm install
```

#### 2. Banco de dados

```bash
# Sobe só o PostgreSQL
docker-compose up postgres -d

# Ou aponte DATABASE_URL para um PostgreSQL existente
```

#### 3. `packages/shared` — não precisa rodar, é uma lib

```bash
# Testes da lib compartilhada
npm test --workspace=@taskboard/shared
```

#### 4. `packages/api-rest`

```bash
# Configure as variáveis
cp packages/api-rest/.env.example packages/api-rest/.env
# Edite DATABASE_URL e JWT_SECRET se necessário

# Gere o Prisma Client e rode as migrations
npm run db:generate --workspace=@taskboard/api-rest
npm run db:migrate --workspace=@taskboard/api-rest

# Rodar em modo desenvolvimento (hot-reload via --watch)
npm run dev --workspace=@taskboard/api-rest

# Rodar em produção
npm run start --workspace=@taskboard/api-rest
```

API disponível em `http://localhost:3001`

#### 5. `packages/api-graphql`

```bash
cp packages/api-graphql/.env.example packages/api-graphql/.env

npm run dev --workspace=@taskboard/api-graphql
# ou
npm run start --workspace=@taskboard/api-graphql
```

GraphQL Playground disponível em `http://localhost:4001/graphql`

#### 6. `packages/frontend`

```bash
cp packages/frontend/.env.example packages/frontend/.env.local

# Desenvolvimento (Next.js dev server com Fast Refresh)
npm run dev --workspace=@taskboard/frontend

# Build de produção
npm run build --workspace=@taskboard/frontend
npm run start --workspace=@taskboard/frontend
```

Frontend disponível em `http://localhost:3000`

---

## Testes

```bash
# Todos os pacotes
npm test

# Pacote específico
npm test --workspace=@taskboard/shared
npm test --workspace=@taskboard/api-rest
npm test --workspace=@taskboard/api-graphql
npm test --workspace=@taskboard/frontend

# Com coverage
npm run test:coverage --workspace=@taskboard/api-rest

# Watch mode (durante desenvolvimento)
npm test --workspace=@taskboard/shared -- --watch
```

O threshold mínimo de cobertura é **70% de linhas** nos pacotes de serviço.

---

## Lint e Formatação

```bash
# Verificar lint em todo o projeto
npm run lint

# Corrigir automaticamente
npm run lint:fix

# Formatar com Prettier
npm run format
```

O pre-commit hook (Husky + lint-staged) executa ESLint automaticamente em arquivos staged.

---

## Variáveis de Ambiente

Cada pacote tem seu próprio `.env.example`. As principais:

| Variável | Padrão | Onde |
|---|---|---|
| `DATABASE_URL` | `postgresql://postgres:postgres@localhost:5432/taskboard` | api-rest, api-graphql |
| `JWT_SECRET` | `dev-secret` | api-rest, api-graphql |
| `JWT_EXPIRES_IN` | `7d` | api-rest |
| `API_REST_PORT` | `3001` | api-rest |
| `API_GRAPHQL_PORT` | `4001` | api-graphql |
| `SENTRY_DSN` | vazio (desabilitado) | api-rest, api-graphql |
| `NEXT_PUBLIC_API_REST_URL` | `http://localhost:3001/api/v1` | frontend |
| `NEXT_PUBLIC_API_GRAPHQL_URL` | `http://localhost:4001/graphql` | frontend |

> Nunca commite arquivos `.env` — estão no `.gitignore`.

---

## CI/CD (GitLab)

Pipeline em `.gitlab-ci.yml`:

```
lint → test → build-docker → deploy-staging → deploy-production (manual)
```

- **lint**: falha rápido antes de rodar testes
- **test**: um job por pacote, publica cobertura como artefato
- **build-docker**: constrói e faz push das imagens para o registry do GitLab
- **deploy-staging**: automático na branch `develop`
- **deploy-production**: manual na branch `main`

---

## Monitoramento

Cada serviço expõe:

- `GET /health` — health check (sem auth)
- `GET /metrics` — métricas no formato Prometheus

Métricas coletadas:
- Métricas padrão do Node.js (CPU, memória, event loop lag)
- `taskboard_rest_http_duration_seconds` — duração de requisições HTTP
- `taskboard_rest_tasks_created_total` — total de tarefas criadas (business metric)
- `taskboard_graphql_operation_duration_seconds` — duração de operações GraphQL

Logs estruturados em JSON via `pino` — compatíveis com Datadog, Loki, CloudWatch.

---

## Referências de Estudo

| Arquivo | O que estudar |
|---|---|
| [`PATTERNS.md`](./PATTERNS.md) | Todos os padrões de projeto com talking points |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Diagrama da arquitetura de microsserviços |
| [`PRD.md`](./PRD.md) | Requisitos completos e decisões de implementação |
| `packages/api-rest/src/application/` | SOLID, Strategy, Builder, Facade |
| `packages/api-rest/src/domain/` | Repository, Factory, entidades OO |
| `packages/api-rest/src/interfaces/http/middleware/` | Chain of Responsibility, Decorator |
| `packages/api-graphql/src/dataloaders/` | DataLoader (N+1) |
| `packages/frontend/src/store/` | Redux Toolkit, createEntityAdapter, middleware |
| `packages/frontend/src/pages/` | SSR vs SSG, getServerSideProps vs getStaticProps |
| `packages/shared/src/utils/fp.js` | pipe, compose, curry, memoize |
