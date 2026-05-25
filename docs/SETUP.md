# Local Setup

## Prerequisites
- Go 1.22+
- Docker + Docker Compose
- Node 18+ (for web)

## Quick Start

```bash
# 1. Start infrastructure
docker compose up -d postgres

# 2. Run migrations
go run ./cmd/migrate

# 3. Start API
go run ./main.go

# 4. Start web
cd web && npm install && npm run dev
```

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| DATABASE_URL | yes | — | Postgres connection string |
| JWT_SECRET | yes | — | Secret for signing JWTs |
| OAUTH_CLIENT_ID | no | — | GitHub OAuth client ID |
| OAUTH_CLIENT_SECRET | no | — | GitHub OAuth client secret |

## Running Tests

```bash
go test ./...
```
