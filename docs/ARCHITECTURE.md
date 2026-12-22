# Zentra Architecture

## Current implementation

This checkout contains one Next.js App Router application. The routes are
implemented in `src/app/` and user interface components in `src/components/`.
Pages are rendered from static UI and in-memory React state.

```text
Browser
  ├── Zentra Next.js frontend
  │    ├── Public landing page and static sample lessons/quiz
  │    ├── Disclosed login, signup, and dashboard previews
  │    └── Read-only wallet page (public address + XLM balance)
  ├── Freighter browser extension (user-approved public address)
  └── Stellar Testnet Horizon (account balance lookup)
```

There is no API service, database, schema, migration, server-side session,
Soroban contract, or transaction worker in this repository. The wallet page
uses the Freighter API to request a public address and confirm the testnet
network, then uses the Stellar SDK's Horizon client at
`https://horizon-testnet.stellar.org` to load the account. An unfunded account
is identified from Horizon's not-found response and linked to testnet Friendbot.
No secret key is requested, stored, or logged. The app does not sign or submit
transactions and does not connect to mainnet.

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
| `/wallet` | Read-only Freighter connection on Stellar Testnet; displays the public key and native XLM balance. Transaction history, rewards, payouts, and credentials are not available. |

## Runtime and dependencies

- Next.js App Router and React render the UI.
- TypeScript checks application types as part of the production build.
- Tailwind CSS provides styling.
- Vitest and Testing Library cover components and selected accessibility behaviors.
- The GitHub Actions workflow installs with `npm ci`, then runs lint, typecheck,
  tests, and build.

No runtime environment variable is currently required. `.env.example` is
intentionally explanatory rather than a source of placeholder credentials.

## Intended future boundaries

Future account, learning-progress, reward, and credential operations require a
trusted backend/API with durable storage and authorization. The frontend must
not make eligibility decisions or store wallet signing secrets. A future
Stellar integration must explicitly configure testnet for development, verify
transaction status and reward eligibility server-side, prevent duplicate
claims, and handle submission failures without success-shaped fallbacks.

Wallet access is limited to this client-side public-data read. Future account,
learning-progress, reward, and credential operations still require the trusted
backend/API boundaries described above.
