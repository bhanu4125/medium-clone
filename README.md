# Medium Clone — Full-Stack Editorial Publishing Platform

A modular, strictly typed TypeScript monorepo implementing a modern dark/light editorial clone of Medium (`#121212` / `#191919` dark surfaces, `#242424` hairline borders, `#E6E6E6` primary text, `#A8A8A8` metadata, `#FFC017` membership accents, and `#1A8917` editorial green).

## Tech Stack

- **Frontend (`client/`):** Next.js 14 (App Router), TypeScript (strict), Tailwind CSS, Framer Motion, Lucide React, Zustand, Vitest + React Testing Library
- **Backend (`server/`):** Node.js, Express, TypeScript (strict), Prisma ORM, PostgreSQL, JWT + HTTP-only cookies, Zod validation, Vitest + Supertest
- **CI/CD (`.github/workflows/ci.yml`):** Parallel GitHub Actions checks for Prettier formatting, ESLint, TypeScript `tsc --noEmit`, Vitest server & client suites, and production builds
- **E2E & Containers:** Playwright (`e2e/` + `.github/workflows/e2e.yml`) and Docker PostgreSQL (`docker-compose.yml`)

## Architecture Overview

```mermaid
flowchart LR
  Browser["Next.js 14 Client (App Router + Zustand)"] -->|HTTP + Cookies| API["Express API + Zod + Rate Limiter"]
  API --> Auth["JWT Auth & RBAC Middleware"]
  API --> Services["Modular Services (Feed, Claps, Search, Stats, Publications)"]
  Services --> Prisma["Prisma ORM"]
  Prisma --> PG["PostgreSQL (docker-compose.yml)"]
```

## Monorepo Structure

```text
.
├── .github/workflows/ci.yml   # Parallel lint, typecheck, test, and build CI
├── scripts/auto-pr.sh         # Atomic PR automation helper
├── client/                    # Next.js 14 App Router frontend
│   └── src/
│       ├── app/               # App Router layout & global styles
│       ├── components/        # UI primitives, auth modal, global shell
│       ├── lib/               # Typed API client, cn, formatters
│       ├── stores/            # Zustand slices (auth, shell, theme, toast)
│       ├── styles/            # Dark & Light editorial CSS custom properties
│       └── types/             # Shared domain TypeScript interfaces
└── server/                    # Express + Prisma backend API
    ├── prisma/                # 12-model schema & editorial seed script
    └── src/
        ├── config/            # Zod-validated environment configuration
        ├── lib/               # AppError hierarchy & Prisma singleton
        ├── middleware/        # Auth (requireAuth/optionalAuth), error handler, rate limiter, Zod validator
        ├── modules/           # auth, users, articles, claps, lists, search, games, highlights, responses, stats, publications, membership
        └── utils/             # JWT, bcrypt password, slug, and read-time helpers
```

## Backend API Endpoints

- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- **Users:** `PATCH /api/users/profile`, `POST /api/users/:id/follow`, `GET /api/users/:username`, `GET /api/users/:username/lists`
- **Articles & Feed:** `GET /api/articles/feed`, `GET /api/articles/staff-picks`, `GET /api/articles/me/stories`, `GET /api/articles/slug/:slug`, `POST /api/articles`, `PATCH /api/articles/:id`, `POST /api/articles/:id/publish`
- **Claps & Lists:** `POST /api/articles/:id/clap` (1–50 atomic cap), `GET /api/lists`, `POST /api/lists`, `POST /api/lists/:id/items`, `DELETE /api/lists/:id/items/:articleId`
- **Highlights & Responses:** `GET /api/articles/:id/highlights`, `POST /api/articles/:id/highlights`, `DELETE /api/highlights/:id`, `GET /api/articles/:id/responses`, `POST /api/articles/:id/responses`, `POST /api/responses/:id/clap`
- **Publications, Membership, Search, Games & Stats:** `GET /api/publications/:slug`, `POST /api/publications`, `POST /api/publications/:id/follow`, `POST /api/membership/upgrade`, `GET /api/search`, `POST /api/games/score`, `GET /api/stats/overview`, `GET /api/stats/stories/:id`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and update `DATABASE_URL` and `JWT_SECRET`.

3. **Generate Prisma client, run migrations, and seed**

   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

4. **Run development servers**

   ```bash
   npm run dev
   ```

5. **Run quality checks & tests**

   ```bash
   npm run lint
   npm run typecheck
   npm test
   ```

