# Contributing to Zentra

Thanks for helping improve Zentra. This repository includes inherited
application code and design assets; preserve the MIT license and existing
third-party attribution. Do not imply that inherited work was newly authored.

## Setup

Requirements: Node.js 20+ and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

No runtime environment variables are currently required.

## Before opening a change

Keep changes focused and follow existing TypeScript/React conventions. Avoid
presenting static samples as real users, course activity, balances, rewards,
credentials, or transactions. If a capability needs a backend, service, key,
or contract not present in this repository, document that boundary rather than
fabricating a production integration.

Run the relevant checks:

```bash
npm test -- --run
npm run lint
npm run build
```

Add focused tests for new behavior and update directly related documentation.
The checked-in CI workflow currently runs lint and build; tests should also be
run locally when changing application behavior.

## Pull requests

Include a concise description, the user-visible impact, and checks actually
executed. Call out API, environment-variable, accessibility, and security
implications. Do not commit credentials, private keys, generated secrets, or
local `.env` files.
