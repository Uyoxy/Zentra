# Zentra API Status

There is no Zentra backend API in this repository. No API route handlers, server
actions, HTTP client, OpenAPI definition, or API test suite are present.
Authentication, course enrollment, learning progress, rewards, and credentials
are not persisted or served by an API.

## Wallet data source

The `/wallet` page connects to Freighter with `@stellar/freighter-api`, verifies
that the selected network passphrase is Stellar Testnet, and calls the Stellar
SDK Horizon client at `https://horizon-testnet.stellar.org` to load the public
account and native XLM balance. An unfunded account is shown as such and linked
to Friendbot. This browser-side read does not call a Zentra API. It does not
request or retain secret keys, sign transactions, submit transactions, or
connect to mainnet. Transactions, rewards, payouts, and credentials are not
available.

## Current frontend routes

The routes below are web pages, not API endpoints:

`/`, `/catalog`, `/dashboard`, `/learn`, `/login`, `/quiz`, `/signup`, `/wallet`.

The catalog filters a static in-memory sample. Quiz answers and form values
remain in page state only and are not submitted to a service. Wallet account
data is read directly from Stellar Testnet Horizon as described above.

## Future API requirements

When a separate Zentra API is designed, document its versioned routes, request
and response schemas, authentication model, authorization rules, rate limits,
error formats, idempotency behavior, and migration/backward-compatibility
policy here. Treat reward claims, wallet association, and credential issuance as
server-authorized operations; never trust eligibility or transaction success
reported only by the browser.
