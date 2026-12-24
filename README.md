# Parfumico

Perfume portfolio and wishlist application built with Next.js, NestJS, and PostgreSQL.

## Structure

- `apps/web` — Next.js frontend
- `apps/api` — NestJS backend
- `packages/shared` — shared TypeScript contracts
- `docker-compose.yml` — local PostgreSQL
- `PLAN.md` — product and engineering plan

## Getting started

Requirements: Node.js 20+, pnpm 9+, and Docker.

```bash
pnpm install
docker compose up -d postgres
pnpm dev
```

Frontend: `http://localhost:3000`. API health check: `http://localhost:3001/health`.
