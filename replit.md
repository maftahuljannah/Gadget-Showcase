# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS v4

## Artifacts

### Electronics Store (ecommerce)
- **Path**: `artifacts/ecommerce/`
- **Preview**: `/` (root)
- **Type**: React + Vite web app (frontend-only)
- **Description**: Modern e-commerce homepage for "TechVault" electronics store
- **Features**:
  - Sticky header with logo, search bar, category navigation, cart/account icons
  - Hero banner slider with auto-advance and manual controls
  - Features bar (Fast Delivery, Easy Returns, Best Price, 24/7 Support)
  - Category grid (8 categories with icons)
  - Trending products horizontal scroll
  - Featured products grid (8 products with hover effects)
  - Promotional banner (gradient, 28% off campaign)
  - Home appliances section with filter tabs
  - New arrivals horizontal scroll
  - Top brand products with brand filter tabs
  - Info/services section (4 cards)
  - Multi-column footer with social icons
- **Color theme**: Orange (#FF6B35) primary, Purple (#6B21A8) secondary
- **Responsive**: Mobile, tablet, desktop

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
