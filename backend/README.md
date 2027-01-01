# Quzetti API

NestJS, TypeORM and PostgreSQL. The website does not use it yet: it still has its own mock menu and `/api/reservations` route.

## Run it locally

You need Node.js 22.13 or newer and PostgreSQL 13 or newer. Create a user and two databases once:

```bash
sudo -u postgres psql -c "CREATE ROLE quzetti LOGIN PASSWORD 'quzetti'"
sudo -u postgres createdb -O quzetti quzetti
sudo -u postgres createdb -O quzetti quzetti_test
```

Then, in `backend/`:

```bash
npm ci
cp .env.example .env
npm run db:migrate
npm run db:seed
npm run start:dev
```

The API listens on http://localhost:4000. Check it with `curl http://localhost:4000/api/health`.

`db:seed` only adds missing categories, dishes and layers. It never changes existing rows, so a price edited in the database stays as it is.

## Endpoints

| Endpoint | Purpose |
|---|---|
| `GET /api/health` | `200` when the database answers, otherwise `503` |
| `GET /api/menu/categories` | Categories in menu order |
| `GET /api/menu/dishes` | Dishes in menu order. `price` is a string in AZN or `null`; `layers` go from bottom to top |
| `POST /api/reservations` | Saves a reservation. At most 10 attempts per IP address in 10 minutes |

Errors are always `{ "ok": false, "error": "…", "errors"?: { "field": "…" } }`.

No endpoint reads reservations, because they hold names and phone numbers. Add one only together with authentication.

The rate limit is kept in memory, so it is per process. Behind a reverse proxy, set `TRUST_PROXY_HOPS`, otherwise all visitors share one limit.

## Checks

```bash
npm run build
npm run lint
npm test
npm run test:e2e
```

`test:e2e` wipes the database in `TEST_DATABASE_URL`.

## Change the database schema

Edit the entities, then generate a migration and add its class to `src/database/database-options.ts`:

```bash
npm run build
npx typeorm migration:generate -d dist/database/data-source.js --pretty src/database/migrations/DescribeTheChange
```
