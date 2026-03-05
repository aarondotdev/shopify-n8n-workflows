# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Shopify + n8n integration demo dashboard. Displays Shopify products/orders, triggers n8n workflows (order sync, inventory alerts, fulfillment), logs events to Supabase, and sends Telegram notifications on new orders.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, and React Query.

## Commands

- `npm run dev` — Start dev server (http://localhost:3000)
- `npm run build` — Production build
- `npm run lint` — Run ESLint (flat config with core-web-vitals + typescript rules)

No test framework is currently configured.

## Architecture

### Data Flow

```
Shopify Store ──webhook──▶ n8n (VPS) ──▶ Supabase + Telegram
                                              ▲
     Next.js Dashboard ◀── reads from ────────┘
         │                  Shopify API
         └── triggers n8n workflows via webhook POST
```

### Pages (App Router)

- `/` — Overview dashboard (stats, recent orders, activity log)
- `/products` — Products grid from Shopify
- `/orders` — Orders table with fulfill action (triggers n8n → Shopify fulfillment API)
- `/workflows` — n8n workflow cards with manual trigger buttons

### API Routes

- `GET /api/shopify/products` and `/api/shopify/orders` — Proxy to Shopify Admin API, fallback to mock data
- `GET /api/stats` — Aggregated dashboard stats from Shopify + Supabase
- `GET /api/events` — Webhook event log from Supabase
- `POST /api/n8n/trigger` — Triggers n8n workflow by `webhook_path`
- `POST /api/webhooks/shopify` — Receives Shopify webhooks, stores in Supabase
- `POST /api/notify/order` — Sends order notification via Telegram

### Key Patterns

- **Graceful fallback**: All API routes return mock data (`lib/mock-data.ts`) when external services are unavailable. Each response includes a `mock: boolean` flag.
- **React Query**: Client-side data fetching via `lib/queries.ts` with 30s stale time. Cache invalidation after mutations (e.g., order fulfillment invalidates `orders`, `stats`, `events` queries).
- **shadcn/ui**: Components in `components/ui/`. Config in `components.json` (style: "new-york"). Badge colors are applied via className rather than variant for status-specific coloring.
- **n8n workflows**: JSON files in `n8n-workflows/` importable into n8n. They use HTTP Request nodes (not n8n credential system) with inline headers for Supabase/Shopify/Telegram auth.

### Lib Layer

- `lib/shopify.ts` — Shopify Admin API client (strips `https://` from store URL)
- `lib/n8n.ts` — n8n webhook trigger + API client (strips `/mcp-server` path from base URL)
- `lib/supabase.ts` — Supabase client
- `lib/telegram.ts` — Telegram Bot API client
- `lib/types.ts` — Shared TypeScript interfaces
- `lib/fetchers.ts` — Maps raw Shopify API responses to app types
- `lib/queries.ts` — React Query fetch functions used by pages

### Supabase Schema

Three tables defined in `supabase/schema.sql`: `webhook_events`, `products`, `orders`. All have RLS enabled with anonymous read/write policies for the dashboard.

## Environment Variables

Required in `.env` (not committed):

```
SHOPIFY_STORE_URL          # e.g. your-store.myshopify.com (with or without https://)
SHOPIFY_ACCESS_TOKEN       # Shopify Admin API access token (shpat_...)
N8N_BASE_URL               # n8n instance URL
N8N_API_KEY                # n8n API key (JWT)
NEXT_PUBLIC_SUPABASE_URL   # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY  # Supabase anon key
DATABASE_URL               # PostgreSQL connection string (for schema setup)
TELEGRAM_BOT_TOKEN         # Telegram bot token
TELEGRAM_CHAT_ID           # Telegram chat/group ID
```

## External Services (MCP)

Configured in `.mcp.json` (not committed):
- **Supabase**, **GitHub**, **Vercel**, **n8n**, **shadcn**

## Deployment

Deployed via Vercel.
