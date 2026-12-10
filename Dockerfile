# syntax=docker/dockerfile:1
# ── Stage 1: Install dependencies ─────────────────────────────────────────────
FROM node:22-alpine AS deps
WORKDIR /app
RUN npm install -g pnpm
# pnpm-workspace.yaml carries the allowBuilds policy for @parcel/watcher,
# sharp and unrs-resolver. Without it pnpm sees no policy, blocks their
# build scripts, and exits 1 with ERR_PNPM_IGNORED_BUILDS.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# ── Stage 2: Build Next.js app ─────────────────────────────────────────────────
FROM node:22-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Only variables the BUILD actually needs are passed here. Two kinds qualify:
#
#   1. Inlined into the client bundle — every NEXT_PUBLIC_* var.
#   2. Consumed while building — `next build` prerenders app/page.tsx and
#      app/not-found.tsx, and app/layout.tsx awaits five Strapi calls, so
#      the build hits the CMS and needs URL + token.
#
# STRAPI_MUTATION_TOKEN qualifies under (2) for a non-obvious reason:
# lib/graphql/client.ts ends with `export const graphql = createGraphqlClient()`,
# constructing at module scope, and getRequiredEnv() throws on a missing value.
# Importing the module during prerender therefore demands it, even though the
# build sends no mutations. Do not remove it without making that init lazy.
#
# STRAPI_WEBHOOK_SECRET and RECAPTCHA_V3_SECRET_KEY are deliberately absent:
# both are read inside POST handlers (app/api/revalidate/route.ts,
# app/api/recaptcha/v3/verify/route.ts) which are never prerendered. ECS
# injects all nine variables at runtime from SSM, so nothing is lost.
ARG STRAPI_API_URL
ARG STRAPI_API_TOKEN
ARG STRAPI_MUTATION_TOKEN
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_STRAPI_API_URL
ARG NEXT_PUBLIC_APP_ENV
ARG NEXT_PUBLIC_RECAPTCHA_V3_SITE_KEY
ARG RECAPTCHA_V3_SECRET_KEY
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID
ARG NEXT_PUBLIC_CLARITY_PROJECT_ID
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_SENTRY_DSN
ARG SENTRY_ORG
ARG SENTRY_PROJECT
ENV STRAPI_API_URL=$STRAPI_API_URL
ENV STRAPI_API_TOKEN=$STRAPI_API_TOKEN
ENV STRAPI_MUTATION_TOKEN=$STRAPI_MUTATION_TOKEN
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL
ENV NEXT_PUBLIC_STRAPI_API_URL=$NEXT_PUBLIC_STRAPI_API_URL
ENV NEXT_PUBLIC_APP_ENV=$NEXT_PUBLIC_APP_ENV
ENV NEXT_PUBLIC_RECAPTCHA_V3_SITE_KEY=$NEXT_PUBLIC_RECAPTCHA_V3_SITE_KEY
ENV RECAPTCHA_V3_SECRET_KEY=$RECAPTCHA_V3_SECRET_KEY
ENV NEXT_PUBLIC_GA_MEASUREMENT_ID=$NEXT_PUBLIC_GA_MEASUREMENT_ID
ENV NEXT_PUBLIC_CLARITY_PROJECT_ID=$NEXT_PUBLIC_CLARITY_PROJECT_ID
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL
ENV NEXT_PUBLIC_SENTRY_DSN=$NEXT_PUBLIC_SENTRY_DSN
ENV SENTRY_ORG=$SENTRY_ORG
ENV SENTRY_PROJECT=$SENTRY_PROJECT
# SENTRY_AUTH_TOKEN uploads source maps during `next build`. It is mounted as a
# BuildKit secret so it never lands in an image layer or build-arg history.
# Without the secret the Sentry plugin skips the upload and the build still passes.
RUN --mount=type=secret,id=sentry_auth_token \
    SENTRY_AUTH_TOKEN="$(cat /run/secrets/sentry_auth_token 2>/dev/null)" pnpm run build

# ── Stage 3: Runtime ──────────────────────────────────────────────────────────
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN npm install -g pnpm
RUN apk add --no-cache nginx nginx-mod-http-headers-more supervisor curl
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public
COPY nginx.conf /etc/nginx/http.d/default.conf
COPY supervisord.conf /etc/supervisord.conf
RUN mkdir -p /var/log/nginx /var/lib/nginx/tmp /run/nginx && \
    chown -R nginx:nginx /var/log/nginx /var/lib/nginx /run/nginx
EXPOSE 80
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
