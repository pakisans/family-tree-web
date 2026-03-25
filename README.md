# Rodoslov — Family Tree Web

**Rodoslov** is a worldwide genealogy platform for building, exploring, and sharing family trees. The name means "genealogy" / "family tree" in Serbian, but the platform is designed for a global audience.

> "Preserve your family's story."

---

## Tech Stack

| Layer           | Technology                                                     |
| --------------- | -------------------------------------------------------------- |
| Framework       | Next.js 16.1 (App Router)                                      |
| Language        | TypeScript 5                                                   |
| Styling         | Tailwind CSS v4                                                |
| i18n            | next-intl 4.8 (Serbian + English)                              |
| Data fetching   | TanStack Query v5                                              |
| Forms           | React Hook Form + Zod                                          |
| State           | Zustand                                                        |
| Tree rendering  | React Flow (`@xyflow/react`) + dagre layout                    |
| Auth            | JWT — access token in memory, refresh token in httpOnly cookie |
| Package manager | pnpm                                                           |

---

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- The Rodoslov backend running (see backend repo)

### Installation

```bash
git clone <repo-url>
cd family-tree-web
pnpm install
```

### Environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Base URL of this Next.js app (canonical URLs, OG tags, sitemap)
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Backend REST API URL (browser Axios client + BFF auth routes)
NEXT_PUBLIC_API_URL=http://localhost:5276

# Direct backend URL for server-side fetch in RSC pages
# Can be an internal/private address in production (e.g. Docker service name)
BACKEND_URL=http://localhost:5276
```

### Run in development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
pnpm build
pnpm start
```

---

## Project Structure

```
app/
  layout.tsx                  # Root layout: fonts, QueryProvider, AuthProvider
  page.tsx                    # Redirects to locale home

  [locale]/                   # Public locale-aware pages (sr / en)
    page.tsx                  # Home page
    about/                    # About page
    families/                 # Family list + detail + public tree + person detail

  app/                        # Authenticated area (no locale prefix)
    layout.tsx                # Auth guard + sidebar
    login/ register/          # Auth pages
    dashboard/                # User dashboard
    families/[id]/            # Family management (members, tree, settings, ...)
    admin/                    # Super-admin panel

  api/auth/                   # BFF auth routes (login, register, logout, refresh, session)
  components/                 # Shared public components (Header)

src/
  features/                   # Feature modules
    tree/                     # Family tree (React Flow nodes, hooks, layout)
    families/                 # Family CRUD
    persons/                  # Person CRUD
    relationships/            # Relationships
    unions/                   # Unions (partnerships)
    collaborators/            # Family collaborators
    auth/                     # Login / register forms & hooks

  lib/
    api/                      # Axios client, BFF client, API modules, query keys
    seo/                      # Metadata builders, JSON-LD structured data

  i18n/                       # next-intl routing, navigation, request config
  providers/                  # AuthProvider, QueryProvider
  stores/                     # Zustand stores (authStore)
  hooks/                      # Shared hooks (useCurrentUser)
  components/                 # Shared UI (Button, Input, Card, icons, ...)
  types/                      # TypeScript types
  constants/                  # Route constants

messages/
  sr.json                     # Serbian translations
  en.json                     # English translations

proxy.ts                      # Next.js middleware (i18n + auth guard)
```

---

## URL Structure

| Locale                       | Example URLs                                                    |
| ---------------------------- | --------------------------------------------------------------- |
| Serbian (default, no prefix) | `/`, `/porodice`, `/porodice/[slug]/stablo`, `/o-projektu`      |
| English                      | `/en/`, `/en/families`, `/en/families/[slug]/tree`, `/en/about` |
| Authenticated (no locale)    | `/app/dashboard`, `/app/families/[id]/tree`                     |

---

## Features

### Public

- Family directory with search
- Public family tree view (interactive, read-only)
- Public person detail pages
- SEO optimized — metadata, Open Graph, JSON-LD, sitemap, robots
- Bilingual (Serbian / English)

### Authenticated

- Create and manage families
- Manage family members (add, edit, dates, biography)
- Interactive family tree with:
  - Person-centered view with depth controls (generations up/down)
  - Full-family graph view
  - Partner and sibling toggles
  - Canvas style switcher (6 color themes, 4 background patterns)
  - Export tree as PNG or PDF
- Relationship and union management
- Invite collaborators by email
- Family privacy settings (public / private)
- Admin panel (super-admin only)

---

## Authentication

Auth uses a BFF (Backend For Frontend) pattern — the browser never talks directly to the backend for auth:

| Route                     | What it does                                                           |
| ------------------------- | ---------------------------------------------------------------------- |
| `POST /api/auth/login`    | Proxies login, sets `rt` httpOnly cookie                               |
| `POST /api/auth/register` | Proxies register, sets `rt` httpOnly cookie                            |
| `GET /api/auth/session`   | Reads `rt` cookie → refreshes tokens → returns `{ accessToken, user }` |
| `POST /api/auth/refresh`  | Rotates the refresh token cookie                                       |
| `POST /api/auth/logout`   | Clears the `rt` cookie                                                 |

The access token lives in Zustand (in-memory only). The Axios client attaches it to every request and auto-retries on 401 after a silent token refresh.

---

## i18n

Configured with `next-intl` and `localePrefix: 'as-needed'`:

- Serbian (`sr`) — default locale, - no url prefix
- English (`en`) — `/en/` prefix

Localized pathnames are defined in `src/i18n/routing.ts`. Use `Link` from `@/i18n/navigation` for public pages, `next/link` for `/app/*` routes.

---

## License

Private — all rights reserved.
