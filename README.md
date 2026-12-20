# Zentra

**Innovation Without Limits.**

Zentra is an educational platform frontend prototype. It contains a public
landing page and sample learning, quiz, account, dashboard, and wallet screens.
It is not yet a production learn-to-earn service: user accounts, saved course
progress, rewards, wallet connections, and credential issuance/verification are
not implemented in this repository.

The project is maintained at [github.com/uyoxy/Zentra](https://github.com/uyoxy/Zentra).
This repository includes inherited application code and design assets; the MIT
license and existing third-party attribution remain in effect.

## What is in this repository

- **Zentra application:** Next.js App Router, React, TypeScript, and Tailwind CSS.
- **Sample learning pages:** static lesson outlines and an interactive sample
  quiz; progress and results are not persisted.
- **Account and wallet pages:** explicitly disclosed frontend previews; no
  authentication, wallet provider, API, or blockchain service is connected.
- **No backend or contracts:** the Zentra API and Zentra Contracts are not
  included in this checkout. No Stellar/Soroban transaction is created or
  submitted by this application.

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
npm run build
```

`npm run test:coverage` runs the Vitest coverage suite. The current CI workflow
runs lint and build; see the audit report for the latest verified test and
dependency-audit results.

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [API status](./docs/API.md)
- [Security policy and limitations](./docs/SECURITY.md)
- [Contributing](./docs/CONTRIBUTING.md)
- [Deployment](./docs/DEPLOYMENT.md)
- [Repository audit](./docs/AUDIT_REPORT.md)
- [Technical requirements draft](./docs/TRD.md)

## Stellar and Soroban

Stellar and Soroban are part of Zentra's intended product direction, but no
wallet adapter, Stellar SDK, Soroban contract, testnet configuration, or
transaction backend is present here. Do not enter wallet secrets or treat any
displayed sample as a real balance, reward, credential, or transaction. Any
future integration must use testnet first and must not expose signing secrets
to browser code.

## License

This project is distributed under the MIT License. See [LICENSE](./LICENSE).
