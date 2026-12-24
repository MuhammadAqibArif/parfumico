# Parfumico — Handover

## Project

Parfumico is a perfume portfolio and wishlist application using Next.js, NestJS, PostgreSQL, and a pnpm monorepo.

GitHub repository: https://github.com/MuhammadAqibArif/parfumico

## Current local setup

- Frontend: `apps/web`
- Backend: `apps/api`
- Shared package: `packages/shared`
- PostgreSQL: `docker-compose.yml`
- Product/engineering plan: `PLAN.md`
- Local frontend: `http://127.0.0.1:3000`
- API health endpoint: `http://127.0.0.1:3001/health`

Run the frontend directly if pnpm's recursive install check blocks development:

```bash
cd apps/web
./node_modules/.bin/next dev -H 127.0.0.1 -p 3000
```

## Implemented

### Login experience

- Premium perfume editorial login page at `/login`.
- Male and female audience profiles, with male selected by default.
- Audience-specific copy, color palette, bottle emblem, and background still-life.
- Light/dark mode toggle with localStorage persistence.
- Audience selection persisted through `parfumico-audience` localStorage.
- Responsive layout, fixed header, right-aligned sign-in button, and matching rounded form controls.

Assets:

- `apps/web/public/images/male-background.png`
- `apps/web/public/images/female-background.png`
- `apps/web/public/images/parfumico-emblem-male.png`
- `apps/web/public/images/parfumico-emblem.png`

### Interior application

Routes:

- `/dashboard` — Overview dashboard with collection, wishlist, and estimated value cards.
- `/collection` — Collection page shell with search/filter controls and empty-state messaging.
- `/wishlist` — Wishlist page shell with priority rows.

The interior app includes:

- Full-width layout beside the navigation rail.
- Expandable/collapsible sidebar.
- Audience-specific bottle logo in the nav.
- Responsive mobile navigation behavior.
- Shared sidebar and top bar in `apps/web/app/(app)/layout.tsx`.
- Interior styling in `apps/web/app/(app)/app.css`.

## Important implementation notes

- The current app data is static/mock data. No authentication or database persistence is wired yet.
- `apps/api/src/app.module.ts` currently only exposes the health controller.
- The login form is visual only; it does not submit to the API.
- The `/perfumes` route is linked from navigation but has not been implemented yet.
- The current layout uses generated PNG assets in `public/images`.

## Recommended next phase

1. Add Prisma and PostgreSQL schema for users, brands, perfumes, collection items, wishlists, and fragrance notes.
2. Implement NestJS authentication: register, login, refresh, logout, guards, and ownership checks.
3. Connect the login form to the API and protect the interior routes.
4. Replace static dashboard/collection/wishlist data with TanStack Query API calls.
5. Build the perfume catalog and `/perfumes` discovery page.
6. Add admin catalog management and seed realistic perfume data.
7. Add unit tests, API tests, and Playwright flows.

## Latest commits

- `4ef3a56` — show audience bottle logo in navigation
- `b81b8cc` — make app main fill available viewport
- `6cce799` — polish collapsed navigation rail
- `8de7ccf` — add collapsible full-width navigation rail
- `11853e3` — add dashboard, collection, and wishlist pages

## Resume checklist

```bash
cd "/Users/aqib/Desktop/PC Data/Projects/Parfumico"
git status
git pull origin main
pnpm install
docker compose up -d postgres
```

Start with the database schema and authentication module. Keep the existing visual language and routes while replacing mock data incrementally.
