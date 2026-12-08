FROM node:24.11.0-alpine AS base
# pnpm 11+ moved its entrypoint to bin/pnpm.mjs; corepack <0.37 hardcodes bin/pnpm.cjs, the exact v0.1.0 failure.
RUN npm i -g corepack@0.37.0 && corepack enable pnpm && corepack prepare pnpm@12.26.0 --activate

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/server/package.json apps/server/
COPY packages/game-messages/package.json packages/game-messages/
COPY packages/game-rules/package.json packages/game-rules/
RUN pnpm install --frozen-lockfile

FROM base AS runner
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/server/node_modules ./apps/server/node_modules
COPY --from=deps /app/packages/game-messages/node_modules ./packages/game-messages/node_modules
COPY --from=deps /app/packages/game-rules/node_modules ./packages/game-rules/node_modules
COPY apps/server ./apps/server
COPY packages/game-messages ./packages/game-messages
COPY packages/game-rules ./packages/game-rules
COPY tsconfig.base.json ./
EXPOSE 3000

ARG ALLOWED_ORIGINS
ENV ALLOWED_ORIGINS=$ALLOWED_ORIGINS
ARG DATABASE_CONNECTION_STRING
ENV DATABASE_CONNECTION_STRING=$DATABASE_CONNECTION_STRING
ARG JWT_SECRET
ENV JWT_SECRET=$JWT_SECRET

WORKDIR /app/apps/server
CMD ["npx", "tsx", "src/index.ts"]
