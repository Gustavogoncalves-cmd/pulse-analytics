# Deployment

> [!info] Production deployment guide — finalized in Phase 8.

## Environments

| Env | Branch | Compose file |
|-----|--------|--------------|
| Dev | main/feature | docker-compose.yml |
| Prod | release tags | docker-compose.prod.yml |

## Docker (production)

```bash
cp .env.example .env  # fill production secrets
docker compose -f docker-compose.prod.yml up -d --build
```

## CI/CD

GitHub Actions pipeline (`.github/workflows/deploy.yml`):
1. On tag `v*` → build images → push to registry → SSH deploy

_Configure registry credentials & deploy host as repo secrets._
