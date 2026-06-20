FROM node:20-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package*.json ./
COPY packages/shared/package*.json ./packages/shared/
COPY packages/frontend/package*.json ./packages/frontend/
RUN npm ci --workspace=@taskboard/shared --workspace=@taskboard/frontend

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY packages/shared ./packages/shared
COPY packages/frontend ./packages/frontend
COPY package*.json ./
RUN npm run build --workspace=@taskboard/frontend

FROM base AS runner
ENV NODE_ENV=production
COPY --from=build /app/packages/frontend/.next ./packages/frontend/.next
COPY --from=build /app/packages/frontend/public ./packages/frontend/public
COPY --from=build /app/node_modules ./node_modules
COPY packages/frontend/package*.json ./packages/frontend/
COPY package*.json ./

EXPOSE 3000
CMD ["node", "packages/frontend/node_modules/.bin/next", "start", "-p", "3000", "./packages/frontend"]
