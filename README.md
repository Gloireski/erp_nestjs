# ERP (NestJS)

Modular ERP backend: Finance, HR, Supply Chain, CRM, and a cross-cutting
Reporting module, all sitting behind JWT auth + role-based access control.

## Setup

```bash
npm install
cp .env.example .env   # fill in your Postgres credentials
npm run start:dev
```

Requires Postgres running locally (or update `.env` to point elsewhere).
Swagger docs are served at `http://localhost:3000/docs` once the app is up.

## Project layout

```
src/
  common/         RBAC building blocks (Role enum, @Roles(), guards)
  auth/           Register/login, JWT strategy, MFA (otplib)
  users/          User entity + self-service "who am I"
  finance/        Invoices, currency conversion, tax, compliance reporting
  hr/             Employees, benefits, training, performance reviews
  supply-chain/   Inventory, suppliers, automated reordering (cron)
  crm/            Customers, leads, pipeline forecasting, campaigns
  reporting/      Standard/custom reports, dashboard, realtime gateway
```

## How the requirements map to the code

**User personas / roles** — `Role.ADMIN`, `Role.MANAGER`, `Role.EMPLOYEE` in
`common/enums/role.enum.ts`. Every controller route is gated with
`@Roles(...)` + `RolesGuard`. Admin sees everything; Manager sees
department-scoped data; Employee sees only their own record (see
`hr.controller.ts`'s `/hr/me` routes).

**User story — HR manager generates performance reports for annual
reviews** — `PerformanceReview` entity (`hr/entities/performance-review.entity.ts`),
recorded via `POST /hr/performance-reviews`, filtered via
`GET /hr/performance-reviews?department=&minScore=`, and re-exposed through
`GET /reporting/performance` so it fits the general reporting pattern
alongside every other module.

**Module-specific functional requirements**
- Finance: multi-currency (`Currency` entity + `convertToBase`), tax
  calculation (`TaxRate` + `calculateTax`), compliance export
  (`generateComplianceReport`).
- HR: self-service (`/hr/me`, `/hr/me/benefits`), benefits, training programs,
  performance reviews (above).
- Supply Chain: real-time-ish inventory (`findItemsNeedingReorder`),
  supplier management, automated reordering via `ReorderScheduler`
  (`@Cron(EVERY_HOUR)`).
- CRM: customers, leads, naive pipeline forecasting, campaigns
  (marketing automation would plug in as a queued job — see note below).

**Reporting & analytics** — `reporting.module.ts`: standard predefined
reports, a filter-based path for custom reports (performance report is the
first example), and a cached dashboard summary. `reporting.gateway.ts` is a
Socket.IO gateway other modules can push into for live dashboard updates
instead of the frontend polling.

**Performance & scalability** — `CacheModule` (swap the in-memory store for
`cache-manager-redis-store` when you deploy), `@nestjs/schedule` batch jobs
run independently of request load, and every service is stateless so the
app can run multiple instances behind a load balancer without code changes.

**Security** — `helmet()` in `main.ts`, bcrypt-hashed passwords, JWT auth via
Passport, RBAC guards on every sensitive route, and an MFA enrollment/verify
flow (`otplib`, TOTP) in `auth.service.ts`. The `mfaSecret` column is marked
`select: false`; encrypt it at rest in production (pgcrypto or a TypeORM
value transformer) and put TLS in front of the app for encryption in
transit.

**Usability** — Swagger/OpenAPI at `/docs` for API discoverability,
consistent `ValidationPipe` error shapes, and self-service endpoints so
employees don't need admin help for basic tasks.

## What's stubbed vs. real

This is a scaffold, not a finished system. Things intentionally left as
TODOs so you can wire in your actual business logic:
- Compliance report is a rough total, not a real audit-ready export.
- Sales forecasting is a naive stage-weighted average, not a model.
- Marketing automation has an entity (`Campaign`) but no send pipeline —
  a `BullMQ` queue is the natural next step.
- No migrations yet — `synchronize: true` is fine for local dev only.
- No tests yet — `@nestjs/testing` + a Postgres test container is the
  standard setup once the shapes above settle.
# erp_nestjs
