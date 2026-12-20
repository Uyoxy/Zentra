# Zentra Deployment

## Current deployment model

This repository contains only the Next.js frontend. It can be built and served
with Node.js; it does not deploy an API, database, Stellar account, or Soroban
contract.

Requirements: Node.js 20+ and npm.

```bash
npm ci
npm run lint
npm test -- --run
npm run build
npm run start
```

`npm run start` serves the production build on the default Next.js port. The
current routes are statically rendered by the build, but deployment should use
a supported Next.js runtime rather than assuming a static export.

## Configuration

No runtime environment variables are currently required. `.env.example` is
provided to make that explicit. Do not add browser-exposed private keys or
secrets. If a future deployment needs configuration, document each variable,
scope, validation rule, and secret/non-secret status before release.

## Release checklist

- Review dependency audit output and resolve applicable advisories.
- Run tests, lint, TypeScript checks (included in the build), and production
  build.
- Configure HTTPS, secure response headers, logging, and host-level secret
  management if/when services are added.
- Clearly describe the app as a frontend preview until authentication,
  persistence, wallet, reward, and credential services are implemented.
- Use Stellar testnet only for any future development integration. Do not deploy
  to mainnet or execute real financial transactions without explicit approval
  and a separate security review.
