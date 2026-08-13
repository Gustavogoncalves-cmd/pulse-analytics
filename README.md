# Pulse Analytics

> **SaaS Dashboard Platform** — Landing page 3D premium + Dashboard inteligente para pequenos negócios.

[![CI](https://github.com/Gustavogoncalves-cmd/pulse-analytics/actions/workflows/ci.yml/badge.svg)](https://github.com/Gustavogoncalves-cmd/pulse-analytics/actions/workflows/ci.yml)
[![Security](https://github.com/Gustavogoncalves-cmd/pulse-analytics/actions/workflows/security.yml/badge.svg)](https://github.com/Gustavogoncalves-cmd/pulse-analytics/actions/workflows/security.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-7-red)](https://redis.io/)

---

## 📋 Sobre

Pulse Analytics é uma plataforma SaaS B2B completa que oferece dashboard inteligente para pequenos negócios gerenciarem seus dados com:

- **Landing page premium** com animações 3D interativas (Three.js + GSAP)
- **Sistema de autenticação completo** (email/senha + Google OAuth 2.0)
- **Dashboard com métricas em tempo real** e gráficos interativos
- **Sistema de planos e pagamentos** (Freemium + Starter + Pro via Stripe)
- **Multi-tenancy** (isolamento de dados por organização)
- **API REST documentada** com Swagger/OpenAPI 3.0

---

## 🏗️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14+ | App Router, SSR, API Routes |
| TypeScript | 5.0+ | Strict mode |
| Tailwind CSS | 3.4+ | Utility-first styling |
| Shadcn/UI | Latest | Accessible components |
| Three.js / R3F | Latest | 3D graphics |
| GSAP | Latest | Scroll animations |
| Framer Motion | Latest | Page transitions |
| Recharts | Latest | Charts |
| Zustand | Latest | State management |
| React Hook Form + Zod | Latest | Forms & validation |
| TanStack Query | Latest | Data fetching |
| next-themes | Latest | Dark/Light mode |
| next-intl | Latest | i18n ready |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20+ | Runtime |
| Express | 4.x | Web framework |
| TypeScript | 5.0+ | Strict mode |
| Prisma | 5.x | ORM |
| PostgreSQL | 15 | Database |
| Redis | 7 | Cache, sessions, queues |
| JWT | — | Auth tokens |
| Google Auth Library | Latest | OAuth 2.0 |
| Stripe SDK | Latest | Payments |
| Helmet.js | Latest | Security headers |
| Winston + Morgan | Latest | Logging |
| Swagger/OpenAPI | 3.0 | API docs |
| Jest + Supertest | Latest | Testing |
| BullMQ | Latest | Job queues |

### DevOps
- **Docker** multi-stage builds (dev/prod)
- **docker-compose** local development
- **GitHub Actions** CI/CD (lint, typecheck, test, build, security, deploy)
- **Dependabot** automated dependency updates

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 15 (via Docker)
- Redis 7 (via Docker)
- pnpm (recommended) or npm

### Development Setup

```bash
# Clone the repository
git clone https://github.com/Gustavogoncalves-cmd/pulse-analytics.git
cd pulse-analytics

# Start infrastructure (PostgreSQL + Redis)
docker compose up -d

# Backend setup
cd backend
cp .env.example .env
# Edit .env — generate secrets with: openssl rand -hex 32
npm install
npx prisma migrate deploy   # applies the committed migrations
npx prisma generate
npx prisma db seed          # demo tenant + admin user
npm run dev                 # http://localhost:3001

# Frontend — scaffolded in Phase 4
```

**Seed credentials:** `admin@pulseanalytics.dev` / `Admin@123456` (tenant `acme-demo`)

### Access Points
| Service | URL | Status |
|---------|-----|--------|
| Backend API — health | http://localhost:3001/health | ✅ live |
| Prisma Studio | `npx prisma studio` (from `backend/`) | ✅ live |
| API Docs (Swagger) | http://localhost:3001/api/docs | Phase 2 |
| Frontend (Landing) | http://localhost:3000 | Phase 4 |
| Frontend (Dashboard) | http://localhost:3000/dashboard | Phase 6 |

> **Current state:** Phase 1 complete. The backend boots, connects to PostgreSQL and Redis,
> and serves `/health`; business endpoints arrive in Phase 2. The frontend is a placeholder
> until Phase 4. Everything above marked with a phase is planned, not built.

---

## 📁 Project Structure

```
pulse-analytics/
├── frontend/                 # Next.js 14+ App Router
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/
│   │   │   ├── ui/         # Base components (Shadcn)
│   │   │   ├── 3d/         # Three.js scenes
│   │   │   ├── charts/     # Dashboard charts
│   │   │   ├── layout/     # Header, Sidebar, Footer
│   │   │   └── forms/      # Reusable forms
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utilities & configs
│   │   ├── stores/          # Zustand stores
│   │   └── styles/          # Global styles
│   └── ...
├── backend/                   # Express + TypeScript
│   ├── src/
│   │   ├── controllers/     # Endpoint logic
│   │   ├── middlewares/     # Auth, rate-limit, validation
│   │   ├── models/          # Prisma schema
│   │   ├── routes/          # Route definitions
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helpers
│   │   ├── config/          # Configurations
│   │   └── server.ts        # Entry point
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   └── tests/
├── docs/                      # Technical documentation
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── SECURITY.md
│   └── DEPLOYMENT.md
├── .github/workflows/         # CI/CD pipelines
├── docker-compose.yml         # Dev environment
├── docker-compose.prod.yml    # Production
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🔐 Security

- **OWASP Top 10** compliance
- JWT access (15min) + refresh tokens (7d) with rotation
- HttpOnly, Secure, SameSite=Strict cookies
- bcrypt salt rounds 12
- Helmet.js security headers (CSP, HSTS, X-Frame-Options, etc.)
- Rate limiting (global, auth, API, webhook)
- Zod validation on all inputs
- Prisma parameterized queries (no SQL injection)

See [SECURITY.md](docs/SECURITY.md) for details.

---

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test
npm run test:coverage

# Frontend tests
cd ../frontend
npm run test
npm run test:e2e
```

---

## 📦 Deployment

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for production deployment instructions.

---

## 🗺️ Roadmap

- [x] Phase 1: Setup & Infrastructure
- [ ] Phase 2: Backend Core (Auth, Multi-tenancy)
- [ ] Phase 3: Backend Features (Stripe, Dashboard API)
- [ ] Phase 4: Frontend Base (Next.js, Tailwind, Auth)
- [ ] Phase 5: Landing Page 3D (Three.js, GSAP)
- [ ] Phase 6: Dashboard (Charts, Tables, Real-time)
- [ ] Phase 7: Payments Frontend (Stripe Checkout)
- [ ] Phase 8: Polish (Tests, SEO, Performance, README)
- [ ] Phase 9: Obsidian Documentation

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes using [Conventional Commits](https://www.conventionalcommits.org/) (`feat: add amazing feature`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Gustavo Gonçalves** — [GitHub](https://github.com/Gustavogoncalves-cmd)

---

> Built with ❤️ as a portfolio project to demonstrate full-stack senior engineering skills.