# Zentra

**Innovation Without Limits.**

Zentra is an educational platform frontend prototype. It contains a public
landing page and sample learning, quiz, account, dashboard, and wallet screens.
The wallet page can connect to Freighter on Stellar Testnet and read a public
account address and XLM balance from Horizon. It cannot authenticate users,
save course progress, issue rewards or credentials, or create transactions.

The project is maintained at [github.com/uyoxy/Zentra](https://github.com/uyoxy/Zentra).
This repository includes inherited application code and design assets; the MIT
license and existing third-party attribution remain in effect.

## What is in this repository

- **Zentra application:** Next.js App Router, React, TypeScript, and Tailwind CSS.
- **Sample learning pages:** static lesson outlines and an interactive sample
  quiz; progress and results are not persisted.
- **Account pages:** login and signup are interactive previews; no account is
  created and no authentication service is connected.
- **Wallet page:** read-only Freighter connection on testnet and XLM balance
  lookup through Horizon. Secret keys are never requested or stored; no signing,
  transaction submission, mainnet access, or reward activity is implemented.
- **No backend or contracts:** the Zentra API and Soroban contracts are not
  included in this checkout. Learning progress, rewards, and credentials are
  not persisted or issued.

See [the architecture overview](./docs/ARCHITECTURE.md) for the current system
boundaries and [the audit report](./docs/AUDIT_REPORT.md) for verified gaps and
baseline checks.

## Requirements

- Node.js 20 or newer
- npm (the checked-in GitHub Actions workflow uses npm)

## Local development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No runtime environment
variables are currently needed; `.env.example` documents that explicitly.

## Quality checks

```bash
npm test -- --run
npm run lint
npm run typecheck
npm run build
```

`npm run test:coverage` runs the Vitest coverage suite. The current CI workflow
runs lint, typecheck, tests, and build; see the audit report for the latest verified test and
dependency-audit results.

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [API status](./docs/API.md)
- [Security policy and limitations](./docs/SECURITY.md)
- [Contributing](./docs/CONTRIBUTING.md)
- [Deployment](./docs/DEPLOYMENT.md)
- [Repository audit](./docs/AUDIT_REPORT.md)
- [Stellar Wave review issues](./docs/WAVE_ISSUES.md)
- [Technical requirements draft](./docs/TRD.md)

## Stellar and Soroban

The wallet page uses `@stellar/freighter-api` and `@stellar/stellar-sdk` to
connect to Freighter and read account data from
`https://horizon-testnet.stellar.org`. If the account is unfunded, it links to
Stellar Friendbot. This is a read-only testnet integration: there is no
mainnet support, secret-key handling, transaction signing/submission, reward
distribution, Soroban contract, or credential verification. Never enter or
share a secret key in this application.

## License

This project is distributed under the MIT License. See [LICENSE](./LICENSE).
