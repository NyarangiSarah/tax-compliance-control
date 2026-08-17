# TaxLedger architecture

## Runtime boundary

TaxLedger is intentionally self-contained. `scripts/server.mjs` serves the browser application and a health endpoint. It does not expose package metadata, repository internals, tests, or arbitrary filesystem paths. The browser uses deterministic data under `src/data`; there is no network call to a tax authority or third-party accounting service.

## Domain modules

`taxCalculations.js` derives transaction, supplier-withholding, payroll, and period liability summaries. `reconciliation.js` owns review classification, matching health, source filters, and reconciliation state transitions. `readiness.js` derives filing gates from transactions, withholding records, payroll rows, and confirmed payments. `payments.js` ranks payment candidates and records confirmed matches. `audit.js` records review and reconciliation activity.

## React state

`useTaxSnapshot` owns the current service snapshot, background refresh, and cleanup of the polling timer. `useReviewPreferences` owns browser-local filter state. `App.js` coordinates period, reconciliation, and payment mutations. Table selection is stored by transaction ID so filtering and source refreshes do not depend on row position. The transaction review panel owns the text currently being edited and exposes a saved-versus-unsaved state to the operator.

## Verification

`domain-smoke.mjs` checks liability calculations, exception counts, filter behavior, reconciliation transitions, readiness, and payment matching without a browser. Playwright verifies rendered period navigation, filters, transaction selection, reconciliation saves, review reversal, payment matching, keyboard entry, readiness cues, and audit filtering. GitHub Actions runs the complete suite on Node.js 20 and Chromium.
