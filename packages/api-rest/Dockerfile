# Multi-stage build — smaller production image
FROM node:20-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package*.json ./
COPY packages/shared/package*.json ./packages/shared/
COPY packages/api-rest/package*.json ./packages/api-rest/
RUN npm ci --workspace=@taskboard/shared --workspace=@taskboard/api-rest

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY packages/shared ./packages/shared
COPY packages/api-rest ./packages/api-rest
COPY package*.json ./
RUN npm run db:generate --workspace=@taskboard/api-rest

FROM base AS runner
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/packages/shared ./packages/shared
COPY --from=build /app/packages/api-rest ./packages/api-rest
COPY --from=build /app/package*.json ./

EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3001/health || exit 1
CMD ["node", "packages/api-rest/src/index.js"]
