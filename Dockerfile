# syntax=docker/dockerfile:1
# ── Stage 1: Install dependencies ─────────────────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

# ── Stage 2: Build Next.js app ─────────────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG STRAPI_API_URL
ARG STRAPI_API_TOKEN
ARG STRAPI_MUTATION_TOKEN
ARG STRAPI_WEBHOOK_SECRET
ARG NEXT_PUBLIC_STRAPI_API_URL
ARG NEXT_PUBLIC_APP_ENV
ENV STRAPI_API_URL=$STRAPI_API_URL
ENV STRAPI_API_TOKEN=$STRAPI_API_TOKEN
ENV STRAPI_MUTATION_TOKEN=$STRAPI_MUTATION_TOKEN
ENV STRAPI_WEBHOOK_SECRET=$STRAPI_WEBHOOK_SECRET
ENV NEXT_PUBLIC_STRAPI_API_URL=$NEXT_PUBLIC_STRAPI_API_URL
ENV NEXT_PUBLIC_APP_ENV=$NEXT_PUBLIC_APP_ENV
RUN npm run build

# ── Stage 3: Runtime ──────────────────────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public
USER nextjs
EXPOSE 3000
CMD ["npm", "run", "start"]