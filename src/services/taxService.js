import { taxProfile, taxPeriods, accounts, filingTypes } from '../data/taxProfile.js';
import { transactions as initialTransactions } from '../data/transactions.js';
import { withholdingItems, payrollRows } from '../data/withholding.js';
import { payments as initialPayments, paymentCandidates } from '../data/payments.js';
import { withReconciliation } from '../domain/reconciliation.js';
import { confirmPayment } from '../domain/payments.js';
import { initialAuditEvents, makeAuditEvent, prependAudit } from '../domain/audit.js';

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
const clone = (value) => structuredClone(value);

export function createTaxService() {
  let transactions = clone(initialTransactions);
  let payments = clone(initialPayments);
  let auditEvents = clone(initialAuditEvents);
  let activePeriodId = '2026-08';
  let refreshRevision = 0;

  const snapshot = () => ({
    taxProfile,
    taxPeriods,
    accounts,
    filingTypes,
    withholdingItems: clone(withholdingItems),
    payrollRows: clone(payrollRows),
    paymentCandidates: clone(paymentCandidates),
    transactions: clone(transactions),
    payments: clone(payments),
    auditEvents: clone(auditEvents),
    activePeriodId,
    refreshRevision
  });

  return {
    async readSnapshot() {
      await wait(20);
      return snapshot();
    },

    async refreshPeriod() {
      await wait(65);
      refreshRevision += 1;
      transactions = transactions.map((item, index) => (
        index % 8 === refreshRevision % 8
          ? { ...item, updatedRevision: item.updatedRevision + 1 }
          : item
      ));
      return snapshot();
    },

    async setPeriod(periodId) {
      await wait(40);
      activePeriodId = periodId;
      auditEvents = prependAudit(
        auditEvents,
        makeAuditEvent('period', 'M. Kilonzo', `Opened ${periodId} filing period.`)
      );
      return snapshot();
    },

    async saveReconciliation(transactionId, note) {
      await wait(140);
      transactions = withReconciliation(transactions, transactionId, note, 'matched');
      auditEvents = prependAudit(
        auditEvents,
        makeAuditEvent('reconciliation', 'M. Kilonzo', `${transactionId} reconciliation saved.`)
      );
      return snapshot();
    },

    async markForReview(transactionId) {
      await wait(90);
      transactions = transactions.map((item) => item.id === transactionId
        ? { ...item, status: 'review', updatedRevision: item.updatedRevision + 1 }
        : item
      );
      auditEvents = prependAudit(
        auditEvents,
        makeAuditEvent('review', 'M. Kilonzo', `${transactionId} returned to review.`)
      );
      return snapshot();
    },

    async reconcilePayment(candidateId) {
      await wait(80);
      const candidate = paymentCandidates.find((item) => item.id === candidateId);
      if (!candidate) throw new Error('Payment candidate is no longer available.');
      payments = confirmPayment(payments, candidate);
      auditEvents = prependAudit(
        auditEvents,
        makeAuditEvent('payment', 'A. Naliaka', `${candidate.narration} reconciled as a confirmed payment.`)
      );
      return snapshot();
    }
  };
}
