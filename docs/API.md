# API Reference

> [!info] Full reference auto-generated via Swagger. Available at `/api/docs` once backend runs.

Base URL: `http://localhost:3001/api/v1`

## Auth
- POST /auth/register
- POST /auth/login
- POST /auth/google
- POST /auth/refresh-token
- POST /auth/logout
- POST /auth/forgot-password
- POST /auth/reset-password
- GET /auth/verify-email/:token

## Users
- GET /users/me
- PUT /users/me
- DELETE /users/me
- PUT /users/me/avatar

## Tenants
- POST /tenants
- GET /tenants/:id
- PUT /tenants/:id
- POST /tenants/:id/invite

## Dashboard
- GET /dashboard/metrics
- GET /dashboard/charts/:type
- GET /dashboard/activity

## Payments
- POST /payments/create-checkout
- POST /payments/webhook
- GET /payments/subscription
- POST /payments/cancel-subscription
- GET /payments/invoices

_Detailed schemas in Phase 2–3._
