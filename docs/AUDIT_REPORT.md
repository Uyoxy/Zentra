# Zentra Repository Audit

**Audit date:** 20 December 2026  
**Repository:** `uyoxy/Zentra`  
**Scope:** Files present in this repository checkout before the Zentra rebrand changes.

## Executive summary

This repository is a single Next.js frontend prototype. It is not the multi-package platform described in the previous README: there is no API service, database, migration, authentication provider, Stellar SDK, Soroban contract, or server-side transaction integration in this checkout. Several pages and the landing page describe simulated users, earnings, rewards, credentials, testimonials, and blockchain activity as real product capabilities. Those claims should not be used to represent a production service.

The codebase builds and lints successfully. The baseline test suite has 142 tests, of which 139 pass and 3 fail. The production dependency audit reports seven advisories (2 moderate, 4 high, 1 critical), including a critical Next.js advisory. No application-owned API endpoints or wallet-signing flows were found in the repository.

## Repository and stack

- **Application:** Next.js App Router, React 19, TypeScript, Tailwind CSS 4.
- **Routes present:** `/`, `/catalog`, `/dashboard`, `/learn`, `/login`, `/quiz`, `/signup`, `/wallet`.
- **Server-side services:** None found. No API route handlers or server actions are present.
- **Data layer:** No database client, schema, migrations, or persistence layer is present.
- **Authentication:** Login and onboarding are client-side visual flows only. The previous commented-out auth context included a hard-coded demo identity and local-storage token; it is not an active authentication system.
- **Blockchain:** No Stellar SDK, Soroban client, wallet adapter, Horizon client, contract address, or transaction-submission code is present. `public/stellar.svg` and Stellar-themed copy are presentation assets/text only.
- **Package management:** `package.json`, `package-lock.json`, and `pnpm-lock.yaml` are present. CI uses npm and runs lint/build, not tests.
- **Assets:** Static logo, favicon, SVG illustrations, and raster images are checked in. The logo image still contains legacy Learnault wordmark artwork.

## Findings

### Critical / high priority

1. **Production dependency advisories.** `npm audit --omit=dev` reported:
   - `next`: critical; installed version falls within affected range.
   - `nanoid`: high.
   - `postcss`: high.
   - `sharp`: high.
   - `source-map-js`: high.
   - `baseline-browser-mapping`: moderate.
   - `semver`: moderate.
   
   The npm audit output indicates fixes are available. Update compatible dependencies and lockfiles, then rerun the audit and full build/tests. These advisories are dependency risks; this audit did not establish that the application is exploitable through a specific route.
2. **No production auth or authorization.** `/login` validates input shape only and does not authenticate. `/signup` does not create an account. There is no session, server-side authorization, rate limiting, or account recovery flow. The UI must not imply that users can securely sign in or register.
3. **Simulated financial/blockchain claims.** Dashboard and wallet pages use hard-coded balances, transaction history, reward amounts, connected-wallet state, credentials, and progress. Signup presents a welcome bonus and says progress/rewards are stored on-chain. No issuing or verification mechanism exists. These claims risk misleading users and should be removed or clearly marked as unavailable preview states.
4. **Unsupported landing-page claims.** The landing page includes fabricated learner counts and first-person testimonials, plus assertions about real Stellar rewards, secure wallets, and payouts. No substantiation or underlying functionality is present.

### Moderate priority

5. **No API/data validation boundary.** There are no API calls or server-side input validation schemas. The forms only perform browser-side email/PIN shape checks. This is insufficient for production authentication or user data management.
6. **No environment configuration.** `.env.example` is empty. No current runtime configuration is needed by the frontend prototype; there are no configured API or Stellar endpoints.
7. **Branding and repository documentation are inconsistent.** Application metadata, visible copy, asset artwork, component/asset paths, README, TRD, roadmap, and design notes retain Learnault naming and claims. README lists API and contract packages absent from this checkout and clone instructions point to a different repository.
8. **Accessibility and test baseline gaps.** The test suite reports:
   - `a11y-keyboard.test.tsx`: mobile-menu button lacks the explicit focus class expected by the test.
   - `a11y-responsive.test.tsx`: viewport meta assertion fails.
   - `wallet-dashboard.test.tsx`: ambiguous query matches two “Share card” buttons.
   
   The suite also emits React warnings for non-DOM `priority`/`jsx` props and an `act()` warning.
9. **Feature actions are incomplete.** Catalog actions do not navigate, signup completion invokes a browser alert, “forgot PIN” has no action, and wallet withdrawal/share controls do not submit real requests. The existing learning, quiz, and dashboard surfaces are static examples rather than persisted LMS workflows.

## Security review

- No frontend secret key, API credential, or wallet private key was found in the checked-in application/configuration. `.env.test` contains only non-secret test flags.
- No SQL or database access exists in this repository, so SQL injection and database authorization cannot be assessed here.
- No active authentication/session implementation, role model, authorization middleware, API request validation, transaction verification, reward eligibility enforcement, idempotency protection, or rate limiting exists here.
- No file upload feature or user-controlled server-side URL fetch was found.
- User-generated content is not submitted to an API. React's normal text rendering is used in the reviewed UI; no unsafe HTML rendering was found in the inspected app source.
- Do not add a private Stellar key to frontend environment variables. Any future transaction signing/reward issuance requires an explicitly designed, reviewed backend and testnet-only setup before production use.

## Validation baseline

Commands executed before implementation:

| Check | Result |
|---|---|
| `npm test -- --run` | Failed: 3 failed / 142 tests; 12 of 15 test files passed. |
| `npm run lint` | Passed. |
| `npm run build` | Passed; all 9 application routes generated as static pages. |
| `npm audit --omit=dev --audit-level=moderate` | Failed: 7 advisories (2 moderate, 4 high, 1 critical). |

The three test failures and dependency advisories are pre-existing baseline findings, not regressions from the changes that follow.

## Recommended next steps

1. Rebrand all visible application content, metadata, assets, and project references while preserving the MIT license and inherited design attribution.
2. Remove unsupported user counts, testimonials, rewards, balances, transactions, wallet-connected states, and on-chain credential claims. Make preview limitations explicit.
3. Upgrade affected dependencies and reconcile both lockfiles; keep npm as the current CI package manager unless the project chooses otherwise.
4. Fix and rerun accessibility/component tests and verify the production build.
5. Document this repository's actual frontend-only architecture and explicitly list backend, authentication, Stellar/Soroban, credentials, and deployment integration as unavailable/not implemented.
6. Design backend/auth/wallet/reward flows separately before presenting them as production functionality.

## Audit limitations

This report covers this Git checkout only. It does not claim to audit the separate `zentra-api` or `zentra-contracts` repositories, deployed infrastructure, hosted services, or live Stellar contracts. No external service credentials were provided or used. The previous product requirements and roadmap are not evidence that the features they describe exist.
