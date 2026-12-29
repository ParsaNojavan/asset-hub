FROM node:22-alpine AS builder
WORKDIR /app

ARG NPM_REGISTRY=https://registry.npmjs.org/
ARG NEXT_PUBLIC_API_URL=http://localhost:7187
ARG NEXT_PUBLIC_STORAGE_URL=http://localhost:5027

ENV NPM_CONFIG_REGISTRY=${NPM_REGISTRY} \
    npm_config_registry=${NPM_REGISTRY} \
    NPM_CONFIG_FETCH_RETRIES=10 \
    NPM_CONFIG_FETCH_RETRY_MINTIMEOUT=5000 \
    NPM_CONFIG_FETCH_RETRY_MAXTIMEOUT=120000 \
    NPM_CONFIG_NETWORK_CONCURRENCY=2 \
    NEXT_TELEMETRY_DISABLED=1 \
    NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL} \
    NEXT_PUBLIC_STORAGE_URL=${NEXT_PUBLIC_STORAGE_URL}

RUN corepack enable && corepack prepare pnpm@9.15.4 --activate \
    && pnpm config set registry ${NPM_REGISTRY} \
    && pnpm config set network-concurrency 2 \
    && pnpm config set fetch-retries 10 \
    && pnpm config set fetch-retry-mintimeout 5000 \
    && pnpm config set fetch-retry-maxtimeout 120000

COPY package.json pnpm-lock.yaml* ./
COPY .npmrc* ./

RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    if [ -f pnpm-lock.yaml ]; then \
      pnpm install --frozen-lockfile --prefer-offline --registry=${NPM_REGISTRY} \
      || pnpm install --frozen-lockfile --registry=https://registry.npmjs.org/; \
    else \
      pnpm install --no-frozen-lockfile --registry=${NPM_REGISTRY}; \
    fi

COPY . .
RUN pnpm run build

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts

EXPOSE 3000
CMD ["./node_modules/.bin/next", "start", "-H", "0.0.0.0", "-p", "3000"]
