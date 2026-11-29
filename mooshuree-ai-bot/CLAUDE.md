# Mooshuree AI Knowledge Bot — API

A WhatsApp knowledge assistant for employees. Employees message on WhatsApp, and the bot answers from department knowledge bases (RAG over Qdrant). Questions it can't answer are escalated to founders, and approved founder answers flow back to the employee.

Stack: Node 24, TypeScript, Express 5, Drizzle ORM + PostgreSQL, Redis (ioredis, used later by BullMQ), Qdrant, and pino for logging.

## Commands

```bash
npm run dev          # tsx watch src/index.ts
npm run build        # tsc -> dist/
npm start            # node dist/index.js
npm run typecheck    # tsc --noEmit; run before calling any change done

npm run db:generate  # drizzle-kit generate: write a SQL migration from model changes
npm run db:migrate   # apply migrations
npm run db:push      # sync the schema directly (local dev only)
npm run db:studio
```

Infrastructure (Postgres, Redis, Qdrant) runs from `../docker-compose.yml`: `docker compose up -d` in the parent folder. The server refuses to start unless all three are reachable.

**Do not run `db:generate`, `db:migrate` or `db:push` unless the user asks.** They change the database or migration history.

## Layout

```
src/
  index.ts            # entry: connects to services, starts the server, graceful shutdown
  app.ts              # express app: requestLogger -> json -> /api routes -> 404 -> errorHandler
  config/env.ts       # the ONLY place process.env is read
  db/                 # clients: postgres.ts (db, pool), redis.ts, qdrant.ts; index.ts re-exports them plus connectAll/closeAll/health
  models/             # Drizzle tables, one per file (<name>.model.ts), plus relations.ts; index.ts exports all
  routes/             # one router per URL prefix (<name>.routes.ts); index.ts mounts them under /api
  controllers/        # request handlers, one file per domain (<name>.controller.ts)
  middlewares/        # request-logger, error/404 handlers
  utils/              # logger.ts, errors.ts, http.ts
```

### Where code goes
- **routes/**: wiring only, mapping method + path to a controller function (plus route-level middleware such as upload or validation). No logic.
- **controllers/**: parse and validate input from `req`, call a service, and send the response. Keep them thin.
- **services/** (create `src/services/<domain>.service.ts` when the first real logic lands): business logic and database, Qdrant and Redis access. Services don't know about `req` or `res`; they take plain arguments and return data or throw errors. Anything reusable (WhatsApp send, Bigin client, embeddings, chunking) belongs here or in a dedicated module, not in a controller.
- **Background work** (PDF processing, embeddings, Bigin sync, message processing) goes on BullMQ queues and is tracked in the `background_jobs` table. Get Redis connections from `createRedisConnection()`.
- A route nested under another resource lives in that prefix's router but calls its own domain's controller. For example, `GET /departments/:id/knowledge` is in `department.routes.ts` and calls `knowledge.controller.ts`.

## Conventions

### TypeScript
- `strict` is on. Don't use `any`; use `unknown` and narrow it. Don't use `@ts-ignore`, and avoid `!` non-null assertions outside config.
- CommonJS output with `NodeNext` resolution. Imports don't use file extensions (`import { db } from "../db"`).
- Use `import type` for type-only imports.
- Use the Drizzle-inferred types (`Employee`, `NewEmployee`, …) instead of redeclaring row shapes.
- Prefer named exports. Routers are the exception: they use `export default router`.

### Naming
- Files: kebab-case with a role suffix: `knowledge-document.model.ts`, `escalation.controller.ts`, `job.routes.ts`, `error.middleware.ts`.
- Controller functions are verb-first and match the action: `listX`, `getX`, `createX`, `updateX`, `deleteX`, `approveEscalation`.
- Put a `// METHOD /api/path` comment above each controller function.
- In the database, tables and columns are snake_case. In TypeScript, properties are camelCase (`departmentId: uuid("department_id")`).

### Database (Drizzle)
- New table: create `src/models/<name>.model.ts`, export it from `models/index.ts`, and add its relations in `models/relations.ts`.
- Every table uses `id: uuid("id").primaryKey().defaultRandom()` and `timestamp(..., { withTimezone: true })`. Tables with `updated_at` use `.defaultNow().$onUpdate(() => new Date())`.
- Status and type columns are `varchar` with a `const` array of allowed values (`enum: xStatuses`). Export the array and reuse it for validation instead of repeating string literals.
- Use `db` from `src/db`. Use `db.transaction()` for multi-table writes, for example an escalation together with its response and message.
- Never build SQL by concatenating strings. Use the query builder or the `sql` tagged template.
- Keep Postgres (`knowledge_chunks.qdrant_point_id`) and Qdrant in sync: deleting or updating a document must also clean up its Qdrant points.

### Errors
- Don't wrap controllers in try/catch just to send a 500. Express 5 forwards thrown errors and rejected promises to `errorHandler`, which logs them and responds.
- Throw the classes in `utils/errors.ts` for expected failures: `NotFoundError`, `BadRequestError(message, details)`, or `HttpError(status, message)`. Anything else becomes a 500, and production hides its message.
- Only catch an error when you can actually handle it (retry, fallback, translate it to an `HttpError`). Never swallow it silently.
- Error responses have the shape `{ error, details?, requestId }`. Don't invent other formats.
- New error-reporting features (storing errors, Sentry, alerts) belong in `errorHandler`, which is the single choke point for endpoint errors.

### Logging
- Never use `console.*`. In handlers use `req.log`, which carries the request ID. Elsewhere use `createLogger("<module>")` from `utils/logger.ts`.
- Pass errors as `{ err }` so pino serializes the stack: `log.error({ err, documentId }, "Embedding failed")`.
- Put structured context in the first argument and a short static message in the second. Don't interpolate data into the message.
- Levels: `debug` for dev detail, `info` for lifecycle and business events, `warn` for recoverable or 4xx problems, `error` for failures, `fatal` for process exit.
- Never log secrets, tokens, full message bodies or phone numbers at `info` or above. Add new sensitive paths to `redact` in `logger.ts`.

### Config
- Read env vars only in `config/env.ts`. Use `required()` for anything the app can't run without.
- When adding a variable, add it to `.env.example` as well. Never commit `.env`.

### API
- Everything is under `/api`. Use JSON in and out, plural resource names, and standard statuses (200, 201 for created, 204 for no content, 400, 404, 409, 422, 501 for stubs).
- List endpoints should support pagination (`?limit=&offset=`, or a cursor) and return `{ data, pagination }` instead of a bare array.
- Validate every input (params, query, body) at the controller boundary before it reaches a service.
- WhatsApp webhook: verify Meta's signature using the raw body, acknowledge quickly with 200, and process asynchronously on a queue. Deduplicate on `messages.whatsapp_message_id`.

## Before calling a change done
1. `npm run typecheck` passes.
2. There is no `console.*`, `any` or leftover debug code.
3. New env vars are in `.env.example`, and new models are exported from `models/index.ts`.
4. Stubs still answering with `notImplemented(res)` are only left when intended.
