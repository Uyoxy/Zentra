# Stellar Wave Program Issues

These are small, independently reviewable follow-up items for functionality
that is not implemented in this frontend prototype.

## 1. Add account and session API

**Context:** Login and signup are previews; they do not create accounts or
authenticate learners.

**Acceptance criteria:** Define and document versioned signup, login, logout,
session refresh, recovery, validation, and rate-limit behavior in a trusted API.
The frontend must not claim success until the API confirms it.

**Difficulty:** Large

## 2. Persist course enrollment and progress

**Context:** Catalog, lesson, and dashboard data are static or held only in
page state.

**Acceptance criteria:** An authenticated learner can enroll in a course,
resume the last incomplete lesson, explicitly complete a lesson, and see saved
progress after reload. Loading, empty, offline, and API error states are tested.

**Difficulty:** Large

## 3. Submit and score assessments

**Context:** The sample quiz is client-side and its answers are not persisted.

**Acceptance criteria:** The API creates an attempt, accepts answers without
revealing correct answers before submission, enforces retry rules, and returns a
typed result. Duplicate submissions are idempotent and failures can be retried.

**Difficulty:** Large

## 4. Design reward eligibility and issuance

**Context:** Zentra does not currently issue rewards or enforce course
completion eligibility.

**Acceptance criteria:** Specify server-owned eligibility rules, fraud controls,
idempotent claims, treasury limits, transaction confirmation, and user-visible
pending/failed/finalized states. Add testnet-only integration tests before any
reward UI is enabled.

**Difficulty:** Large

## 5. Design a Soroban credential contract

**Context:** Credential issuance and on-chain verification are not implemented.

**Acceptance criteria:** Produce a reviewed contract design covering issuer
authorization, credential schema/versioning, learner consent, privacy-preserving
references (no personal data on-chain), revocation, replay protection, upgrade
policy, events, and testnet deployment. Include threat modeling and contract
tests before implementation.

**Difficulty:** Large

## 6. Build credential issuance and verification views

**Context:** The wallet page currently labels credentials unavailable; there is
no issuer or verifier service.

**Acceptance criteria:** After the contract and trusted issuer exist, show
credential issuer, status, course association, and verifiable proof. Public
verification must handle valid, revoked, pending, and not-found states without
exposing learner data.

**Difficulty:** Large

## 7. Add wallet activity history

**Context:** The wallet page reads only an XLM balance from Stellar Testnet; it
does not show transaction history, rewards, or payouts.

**Acceptance criteria:** Add paginated, explicitly sourced testnet account
activity with loading, empty, partial, and network error states. Label any
reward-specific records unavailable until a trusted reward service exists.

**Difficulty:** Medium

## 8. Support offline lesson access

**Context:** Lessons are static previews and there is no download or progress
sync behavior.

**Acceptance criteria:** Learners can explicitly download and remove approved
lesson content, see storage usage and content version, and safely reconcile
queued progress when online. Test duplicate sync, stale content, and storage
limits.

**Difficulty:** Large