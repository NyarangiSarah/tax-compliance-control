import assert from 'node:assert/strict';
import { transactions } from '../src/data/transactions.js';
import { withholdingItems, payrollRows } from '../src/data/withholding.js';
import { payments, paymentCandidates } from '../src/data/payments.js';
import {
  transactionTaxSummary,
  withholdingSummary,
  payrollSummary,
  filingLiability
} from '../src/domain/taxCalculations.js';
import {
  reconciliationIssues,
  matchHealth,
  filterTransactions,
  withReconciliation
} from '../src/domain/reconciliation.js';
import { filingReadiness } from '../src/domain/readiness.js';
import { paymentMatchCandidates, confirmPayment } from '../src/domain/payments.js';

const transactionSummary = transactionTaxSummary(transactions);
assert.ok(transactionSummary.outputTax > transactionSummary.inputTax);
assert.equal(transactionSummary.reviewCount, 5);

const supplier = withholdingSummary(withholdingItems);
assert.equal(supplier.exceptions, 2);
assert.ok(supplier.withheld > 0);

const payroll = payrollSummary(payrollRows);
assert.equal(payroll.reviewCount, 1);

const liability = filingLiability({ transactions, withholdingItems, payrollRows, payments });
assert.ok(liability.grossLiability > 0);
assert.ok(liability.paid > 0);

assert.equal(reconciliationIssues(transactions).length, 5);
assert.ok(matchHealth(transactions) > 70);
assert.equal(
  filterTransactions(transactions, { query: 'cedar', direction: 'all', status: 'all' }).length,
  5
);

const resolved = withReconciliation(transactions, 'TX-8424', 'Classification evidence checked.');
assert.equal(resolved.find((item) => item.id === 'TX-8424').status, 'matched');
assert.equal(resolved.find((item) => item.id === 'TX-8424').updatedRevision, 2);

const readiness = filingReadiness({ transactions, withholdingItems, payrollRows, payments });
assert.equal(readiness.readyToFile, false);
assert.equal(readiness.total, 4);

const candidates = paymentMatchCandidates(liability.balanceDue, paymentCandidates);
assert.equal(candidates.length, paymentCandidates.length);
assert.ok(candidates[0].difference <= candidates.at(-1).difference);

const withPayment = confirmPayment(payments, paymentCandidates[0]);
assert.equal(withPayment.length, payments.length + 1);

console.log('Tax compliance domain smoke checks passed.');
