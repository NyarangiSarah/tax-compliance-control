# TaxLedger Compliance Control

TaxLedger is a local-first React workspace for reviewing a tax period before filing. It combines transaction-level tax treatment, supplier and payroll withholding schedules, payment reconciliation, filing-readiness checks, and an auditable review trail.

The repository uses deterministic local records so development and tests do not require tax authority credentials, production taxpayer data, a database, or an external service. Rates and classifications in the sample workspace are configuration data for the application and are not presented as statutory guidance.

## Main workflows

Reviewers can inspect output and input tax positions, search sales and purchase transactions, record reconciliation evidence, return matched items to review, inspect withholding exceptions, rank bank payment candidates, reconcile confirmed payments, monitor filing-readiness checks, filter the audit trail, and retain safe review filters in browser storage.

## Local verification

Use Node.js 20 and npm 10.8.2.

```bash
npm ci
npx playwright install chromium
npm run verify
```

For interactive development run `npm run dev` and open `http://127.0.0.1:4173`.

## Repository conventions

The project contains one React package at the repository root and one frozen npm lockfile. Browser tests use Playwright against the local server. The server exposes only application assets and required browser dependencies; Git internals, tests, package metadata, and other project files are not web-accessible.

Keep changes focused on observable review behavior. Preserve keyboard access, stable transaction identity, async status feedback, timer cleanup, and the separation between configured application rules and real-world tax advice.
