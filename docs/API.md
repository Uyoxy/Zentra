# Zentra API Status

There is no backend API in this repository. No API route handlers, server
actions, HTTP client, OpenAPI definition, or API test suite are present.
Authentication, course enrollment, learning progress, rewards, wallets, and
credentials are not persisted or served by an API.

## Current frontend routes

The routes below are web pages, not API endpoints:

`/`, `/catalog`, `/dashboard`, `/learn`, `/login`, `/quiz`, `/signup`, `/wallet`.

The catalog filters a static in-memory sample. Quiz answers and form values
remain in page state only and are not submitted to a service.

## Future API requirements

When a separate Zentra API is designed, document its versioned routes, request
and response schemas, authentication model, authorization rules, rate limits,
error formats, idempotency behavior, and migration/backward-compatibility
policy here. Treat reward claims, wallet association, and credential issuance as
server-authorized operations; never trust eligibility or transaction success
reported only by the browser.
