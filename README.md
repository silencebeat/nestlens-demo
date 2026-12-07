# NestLens Demo API

A small but realistic NestJS API used to demonstrate [NestLens](https://github.com/silencebeat/nestjs-devtools-dashboard): architecture exploration, routes/OpenAPI, logs, health checks, and HTTP performance telemetry.

## Requirements

- Node.js 20+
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
DEVTOOLS_TARGET_NAME=NestLens Demo
DEVTOOLS_TARGET_URL=http://127.0.0.1:8000
DEVTOOLS_API_BASE_URL=http://127.0.0.1:8080
DEVTOOLS_HEALTH_CHECK_PATH=/health
DEVTOOLS_OPENAPI_URL=http://127.0.0.1:8080/nestlens/openapi
NESTLENS_TOKEN=the-same-secret-as-the-demo-backend
```

The `NESTLENS_TOKEN` value must be identical in the dashboard and this backend. The target ID configured in the backend must match the dashboard target ID (or the target's `id` in `DEVTOOLS_TARGETS`).

For the architecture graph, install and configure the official NestJS Devtools integration in this app, keeping its introspection listener private on port 8000. The SDK's architecture proxy is enabled in the demo configuration and exposes an authenticated endpoint at `/nestlens/devtools/snapshot`.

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
