# Parfumico — Product and Engineering Plan

## 1. Product goal

Parfumico will help a user maintain a personal perfume portfolio and a wishlist in one place. The first release should make it fast to:

- Browse and search perfumes.
- Add a perfume to a personal collection.
- Track useful ownership details such as bottle size, quantity, purchase date, and status.
- Add perfumes to and remove them from a wishlist.
- See collection and wishlist summaries from a dashboard.

The initial version is single-user-per-account. Sharing, public profiles, recommendations, and marketplace features are explicitly out of scope for the MVP.

## 2. MVP scope

### Authentication and account

- Register, log in, log out, and refresh sessions.
- Password hashing with Argon2 or bcrypt.
- Protected frontend routes and authenticated API endpoints.
- A basic account/profile endpoint.

### Perfume catalog

- Perfume records with brand, name, concentration, gender/category, description, release year, image URL, and fragrance notes.
- Search by perfume name or brand.
- Filtering by brand, concentration, category, and fragrance notes.
- Pagination and sorting.
- Admin-only catalog create/update/archive operations in the first implementation. A public admin UI can follow after the core app.

### Personal portfolio

- Add a catalog perfume to a user's collection.
- Update collection metadata: bottle size, quantity, ownership status, purchase date, purchase price, currency, location, and personal notes.
- Remove an item from the collection without deleting the catalog perfume.
- Collection list, detail view, and summary counts.

### Wishlist

- Add a catalog perfume to a wishlist.
- Remove an item from the wishlist.
- Optional priority and notes per wishlist item.
- Wishlist list with search, sorting, and duplicate prevention.

## 3. Suggested architecture

Use a TypeScript monorepo so frontend and backend can share types and validation contracts later.

```text
parfumico/
  apps/
    web/                  Next.js web application
    api/                  NestJS REST API
  packages/
    shared/               DTO types, enums, API helpers, validation schemas
    config/               Shared lint, TypeScript, and environment helpers
  infra/
    docker-compose.yml    PostgreSQL and optional local services
  docs/
    api.md
    decisions/
```

Recommended foundations:

- Next.js with App Router, TypeScript, Tailwind CSS, and a component library only where it improves consistency.
- NestJS with REST endpoints, modular feature boundaries, and OpenAPI/Swagger.
- PostgreSQL with Prisma ORM and migrations.
- TanStack Query for server state and caching.
- Zod on the frontend/shared boundary and NestJS DTO validation on the API.
- Docker Compose for local PostgreSQL.
- Vitest/Jest for unit tests and Playwright for critical browser flows.

## 4. Backend modules

```text
AuthModule
UsersModule
PerfumesModule
BrandsModule
CollectionsModule
WishlistsModule
UploadsModule          (can initially be URL-only)
HealthModule
```

Each module should own its controller, service, DTOs, persistence queries, and tests. Keep business rules in services rather than controllers.

## 5. Core data model

### User

- `id` UUID primary key
- `email` unique, normalized
- `passwordHash`
- `displayName`
- timestamps

### Brand

- `id` UUID primary key
- `name` unique
- optional `website`, `logoUrl`

### Perfume

- `id` UUID primary key
- `brandId` foreign key
- `name`
- `slug` unique
- `concentration` enum: `EDC`, `EDT`, `EDP`, `PARFUM`, `EXTRAIT`, `OTHER`
- `category` enum/string, nullable
- `description`, `releaseYear`, `imageUrl`
- timestamps and optional `archivedAt`

### FragranceNote

- `id` UUID primary key
- `name` unique
- `noteType` enum: `TOP`, `HEART`, `BASE`, `OTHER`

### PerfumeNote

- `perfumeId`, `noteId` composite primary key

### CollectionItem

- `id` UUID primary key
- `userId`, `perfumeId`
- `sizeMl`, `quantity`
- `status` enum: `OWNED`, `DECANT`, `EMPTY`, `SOLD`
- `purchaseDate`, `purchasePrice`, `currency`, `storageLocation`
- `personalNotes`
- timestamps
- unique constraint on `(userId, perfumeId, sizeMl, status)` to avoid accidental duplicates

### WishlistItem

- `id` UUID primary key
- `userId`, `perfumeId`
- `priority` enum: `LOW`, `MEDIUM`, `HIGH`
- `notes`
- timestamps
- unique constraint on `(userId, perfumeId)`

Add indexes for perfume search fields, foreign keys, and user-owned item queries.

## 6. Initial REST API

```text
POST   /auth/register
POST   /auth/login
POST   /auth/refresh
POST   /auth/logout
GET    /users/me

GET    /perfumes?q=&brandId=&concentration=&category=&note=&page=&limit=&sort=
GET    /perfumes/:id
POST   /perfumes                  admin
PATCH  /perfumes/:id              admin
DELETE /perfumes/:id              admin/archive

GET    /collection
GET    /collection/summary
POST   /collection
GET    /collection/:id
PATCH  /collection/:id
DELETE /collection/:id

GET    /wishlist
POST   /wishlist
PATCH  /wishlist/:id
DELETE /wishlist/:id
```

Use a consistent response envelope for paginated resources, for example `{ data, meta: { page, limit, total, totalPages } }`. Return appropriate `401`, `403`, `404`, `409`, and `422` errors with a stable error shape.

## 7. Frontend routes and key screens

```text
/login
/register
/dashboard
/perfumes
/perfumes/[slug]
/collection
/collection/[id]
/wishlist
/settings
```

The dashboard should show collection count, wishlist count, owned value when prices are available, recently added items, and quick actions. Use responsive cards/table views, loading skeletons, empty states, and clear error states from the start.

## 8. Security and quality requirements

- Validate and normalize all input at the API boundary.
- Never expose password hashes or session secrets.
- Use secure, HTTP-only cookies for refresh/session handling where deployment allows it.
- Enforce ownership checks on every collection and wishlist mutation.
- Rate-limit authentication endpoints.
- Configure CORS from environment values, not a wildcard in production.
- Add structured logging, health checks, and database migration checks.
- Add automated tests for auth, ownership, duplicate prevention, pagination, and catalog search.

## 9. Delivery phases

### Phase 0 — Foundation

Initialize the monorepo, environment configuration, Docker PostgreSQL, linting/formatting, CI, Prisma, NestJS, Next.js, and shared package conventions.

### Phase 1 — Authentication

Implement user model, registration/login/refresh/logout, guards, session strategy, frontend auth state, and protected layouts.

### Phase 2 — Catalog

Implement brands, perfumes, notes, migrations, seed data, search/filter/pagination endpoints, and catalog browsing/detail screens.

### Phase 3 — Collection

Implement collection CRUD, ownership rules, summary endpoint, dashboard cards, collection list/detail screens, and edit forms.

### Phase 4 — Wishlist

Implement wishlist CRUD, priorities, duplicate handling, list/detail interactions, and dashboard integration.

### Phase 5 — Hardening

Add admin catalog workflow, API documentation, test coverage, accessibility review, responsive polish, error monitoring, production environment configuration, and deployment documentation.

## 10. Definition of done for MVP

- A new user can register, log in, browse seeded perfumes, add items to a collection, edit collection details, add/remove wishlist items, and log out.
- A user cannot read or mutate another user's collection or wishlist.
- Search, filtering, pagination, loading, empty, and error states work on desktop and mobile.
- Database schema and migrations are reproducible from a clean checkout.
- CI passes linting, type checks, unit tests, and critical end-to-end tests.
- API behavior is documented with Swagger and the local setup is documented in `README.md`.

## 11. Decisions to confirm before implementation

1. Is the first release single-user/private, or should users be able to publish collections?
2. Should catalog management be admin-only, or can users submit new perfumes?
3. Should collection items support multiple bottles of the same size, or should quantity be represented as separate records?
4. Which image storage should be used in production: external URLs initially, or object storage such as S3 from day one?
5. Is monetary collection valuation required for MVP, and which currencies must be supported?
