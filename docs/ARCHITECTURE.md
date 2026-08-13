# Architecture

> [!info] This document will be completed in Phase 2.

## Overview

Pulse Analytics is a multi-tenant SaaS platform with a decoupled frontend (Next.js) and backend (Express + Prisma).

## High-level diagram

```mermaid
flowchart LR
    Browser[Browser Client] -->|HTTPS| Frontend[Next.js 14]
    Frontend -->|REST API / WebSocket| Backend[Express API]
    Backend -->|Prisma ORM| Postgres[(PostgreSQL)]
    Backend -->|cache/session/queue| Redis[(Redis)]
    Backend -->|webhooks| Stripe[Stripe API]
    Backend -->|OAuth| Google[Google OAuth]
```

## Layers

- **Frontend (Next.js App Router)** — SSR landing, client dashboard, auth UI
- **Backend (Express + TS)** — Controller → Service → Repository pattern
- **Data layer** — PostgreSQL (Prisma), Redis (cache/sessions/queues)
- **External integrations** — Stripe, Google OAuth

_See full detail after Phase 2 implementation._
