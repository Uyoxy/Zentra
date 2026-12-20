# Zentra Architecture

## Current implementation

This checkout contains one Next.js App Router application. The routes are
implemented in `src/app/` and user interface components in `src/components/`.
Pages are rendered from static UI and in-memory React state.

```text
Browser
  └── Zentra Next.js frontend
       ├── Public landing page
       ├── Static sample catalog, lesson, and quiz
       └── Disclosed login, signup, dashboard, and wallet previews
```

There is no API service, database, schema, migration, server-side session,
wallet adapter, Stellar SDK, Horizon client, Soroban contract, or transaction
worker in this repository. The words “Zentra API” and “Zentra Contracts” refer
to planned components outside this checkout, not running services.

## Route inventory

| Route | Current behavior |
|---|---|
| `/` | Public landing page with links to sample learning screens. |
| `/catalog` | Static sample lesson catalog with client-side search/category filtering. |
| `/learn` | Static lesson preview; progress is not persisted. |
| `/quiz` | In-memory sample quiz; results do not issue rewards or credentials. |
| `/login` | Client-side form validation only; does not authenticate or submit data. |
| `/signup` | Interactive onboarding preview only; does not create an account. |
| `/dashboard` | Honest empty/availability state; no learner records are loaded. |
| `/wallet` | Honest unavailable state; no wallet or transaction data is shown. |

## Runtime and dependencies

- Next.js App Router and React render the UI.
- TypeScript checks application types as part of the production build.
- Tailwind CSS provides styling.
- Vitest and Testing Library cover components and selected accessibility behaviors.
- The GitHub Actions workflow installs with `npm ci`, then runs lint and build.

No runtime environment variable is currently required. `.env.example` is
intentionally explanatory rather than a source of placeholder credentials.

## Intended future boundaries

Future account, learning-progress, reward, and credential operations require a
trusted backend/API with durable storage and authorization. The frontend must
not make eligibility decisions or store wallet signing secrets. A future
Stellar integration must explicitly configure testnet for development, verify
transaction status and reward eligibility server-side, prevent duplicate
claims, and handle submission failures without success-shaped fallbacks.

No such integration is implemented here. This architecture document does not
assert that those future services exist.
