# syntax=docker/dockerfile:1

FROM node:22-alpine AS builder
WORKDIR /app

RUN apk add --no-cache gcc musl-dev binutils python3

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.mjs ./
COPY server ./server
COPY src ./src
COPY public ./public
COPY bench ./bench

RUN sh bench/build.sh && npm run build

FROM node:22-alpine AS runtime
WORKDIR /app

RUN apk add --no-cache python3

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY server.mjs ./
COPY server ./server
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/bench/wc_asm /app/bench/wc_c /app/bench/wc_asm.s /app/bench/wc_asm_aarch64.s /app/bench/wc_c.c /app/bench/wc_py.py ./bench/
COPY --from=builder /app/bench/data ./bench/data

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/login').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.mjs"]
