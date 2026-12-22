# Zentra Security

## Current security scope

This repository is a frontend prototype. It has no production authentication,
session management, authorization model, API, database access, wallet signing,
reward issuance, or credential verification. The login and signup pages are
disclosed previews and do not send or save submitted values. The wallet page
requests a public address through Freighter and reads its Stellar Testnet
balance; that address is held in page memory only. Do not enter real credentials,
PINs, or secret keys into preview screens.

The application does not currently require runtime secrets. Never put Stellar
secret keys, signing seeds, API tokens, or service credentials in client-side
environment variables, source files, or browser storage. The wallet page does
not request or store a secret key and does not sign or submit transactions.

## Reporting a vulnerability

Please report suspected security issues privately through
[GitHub Security Advisories](https://github.com/uyoxy/Zentra/security/advisories/new)
when available, or contact the repository owner through GitHub. Include the
affected route/file, impact, and a minimal safe reproduction. Do not publish
credentials or exploit another user's account or infrastructure.

## Security requirements before production use

- Implement server-side authentication, secure session/cookie handling, account
  recovery, rate limiting, and authorization checks.
- Validate and constrain every request at the API boundary; use parameterized
  database queries and migrations if persistence is added.
- Keep transaction signing and reward eligibility enforcement on a trusted
  backend. Verify finalized Stellar testnet transaction results and use
  idempotency controls before considering production use.
- Use a separate, least-privilege deployment identity and keep secrets in the
  hosting provider's secret store.
- Review dependency advisories and run tests, lint, type checks, and production
  builds before release.

See [AUDIT_REPORT.md](./AUDIT_REPORT.md) for the repository-specific audit
scope, findings, and baseline. This policy does not certify external API,
contract, or hosted infrastructure security.
