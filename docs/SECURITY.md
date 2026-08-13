# Security

> [!info] Implementation details in Phase 2–3.

## OWASP Top 10 coverage

### A01: Broken Access Control
- Multi-tenancy via `tenant_id` scoping on all queries
- JWT auth middleware + role-based authorization

### A02: Cryptographic Failures
- bcrypt (salt rounds 12) for passwords
- JWT signed with 256-bit hex secrets
- HTTPS only in production

### A03: Injection
- Prisma parameterized queries
- Zod validation on all inputs

### A04: Insecure Design
- Controller → Service → Repository separation
- Centralized error handling

### A05: Security Misconfiguration
- Helmet.js (CSP, HSTS, X-Frame-Options: DENY, nosniff)
- CORS whitelist explicit

### A07: Auth Failures
- Access token 15 min, refresh token 7d with rotation
- HttpOnly + Secure + SameSite=Strict cookies
- Rate limit: 5 req/min auth, lockout after 10 attempts

### A09: Security Logging
- Winston structured logging
- Audit log table for sensitive actions
