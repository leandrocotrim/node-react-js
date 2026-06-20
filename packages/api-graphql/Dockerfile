FROM node:20-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package*.json ./
COPY packages/shared/package*.json ./packages/shared/
COPY packages/api-graphql/package*.json ./packages/api-graphql/
RUN npm ci --workspace=@taskboard/shared --workspace=@taskboard/api-graphql

FROM base AS runner
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY packages/shared ./packages/shared
COPY packages/api-graphql ./packages/api-graphql
COPY package*.json ./

EXPOSE 4001
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:4001/health || exit 1
CMD ["node", "packages/api-graphql/src/index.js"]
