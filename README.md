# NestLens Demo API

A small but realistic NestJS API used to demonstrate [NestLens](https://github.com/silencebeat/nestjs-devtools-dashboard): architecture exploration, routes/OpenAPI, logs, health checks, and HTTP performance telemetry.

## Requirements

- Node.js 22.22.3+ (required by the NestJS 12 CLI toolchain)
- npm
- NestJS 12
- A running NestLens dashboard
- NestJS Devtools integration for the architecture graph

## Quick start

```bash
git clone https://github.com/silencebeat/nestlens-demo.git
cd nestlens-demo
npm install
cp .env.example .env
```

Edit `.env` and set the dashboard URL and shared token:

```env
NESTLENS_URL=http://localhost:3000
NESTLENS_TOKEN=replace-with-the-same-secret-configured-in-the-dashboard
NESTLENS_TARGET_ID=nestlens-demo
PORT=8080
```

Start the API:

```bash
npm run start:dev
```

- API: http://localhost:8080
- Swagger UI: http://localhost:8080/api
- Health: http://localhost:8080/health
- NestLens OpenAPI endpoint: http://localhost:8080/nestlens/openapi

## NestLens dashboard setup

Configure the dashboard to use this demo:

```env
DEVTOOLS_TARGETS=[{"id":"nestlens-demo","name":"NestLens Demo","url":"http://127.0.0.1:8000","apiBaseUrl":"http://127.0.0.1:8080","healthCheckPath":"/health","openApiUrl":"http://127.0.0.1:8080/nestlens/openapi","snapshotUrl":"http://127.0.0.1:8080/nestlens/devtools/snapshot"}]
NESTLENS_TOKEN=the-same-secret-as-the-demo-backend
```

The `NESTLENS_TOKEN` value must be identical in the dashboard and this backend. The backend's `NESTLENS_TARGET_ID=nestlens-demo` must match the `id` in the dashboard's `DEVTOOLS_TARGETS` entry.

The demo already includes `@nestjs/devtools-integration`. It enables Nest's snapshot metadata and starts the Devtools introspection listener on port 8000 in non-production environments. The SDK's architecture proxy is enabled and exposes an authenticated endpoint at `/nestlens/devtools/snapshot`. The listener is disabled when `NODE_ENV=production`; do not expose port 8000 publicly.

## Demo endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Health probe |
| GET | `/users` | List demo users |
| GET | `/users/:id` | Get a user |
| GET | `/products` | List products |
| GET | `/products/:id` | Get a product |
| GET | `/orders` | List orders |
| GET | `/orders/:id` | Get an order |
| POST | `/orders` | Create a demo order |
| GET | `/payments` | List payments |
| POST | `/payments/:id/charge` | Simulate a payment |
| GET | `/demo/traffic` | Generate a short burst of varied requests |
| GET | `/demo/slow` | Simulate a slow endpoint |
| GET | `/demo/error` | Generate a controlled HTTP 500 for telemetry demos |

All data is in-memory and resets when the process restarts. This is a demo app; do not use it as a production backend.

## Generate dashboard activity

Run the traffic generator to populate API Health & Performance with request volume and latency samples:

```bash
npm run demo:traffic
```

The script calls the local API with a mix of successful, slow, and controlled error requests. It does not require a separate load-testing tool.

## Scripts

```bash
npm run start:dev       # watch mode
npm run build           # compile
npm run start:prod      # run compiled app
npm run demo:traffic    # generate sample API traffic
npm run typecheck       # TypeScript check
```

## Notes

- Metrics and logs are sent by the `nestlens-nestjs` SDK using best-effort delivery; telemetry failures do not block API requests.
- The SDK does not intentionally collect request or response bodies, query strings, headers, cookies, or user identifiers.
- Keep the NestJS Devtools introspection port private. Do not expose port 8000 directly to the public internet.
- For remote dashboards and backends, use HTTPS and a server-side secret token.
