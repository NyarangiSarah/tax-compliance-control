export function reconciliationIssues(transactions) {
  return transactions
    .filter((transaction) => transaction.status === 'review')
    .map((transaction) => ({
      id: transaction.id,
      severity: transaction.taxClass === 'exempt' ? 'medium' : 'high',
      reason: transaction.taxClass === 'exempt'
        ? 'Tax treatment requires supporting classification evidence.'
        : 'Transaction needs ledger-to-source reconciliation before filing.',
      source: transaction.source
    }));
}

export function matchHealth(transactions) {
  if (!transactions.length) return 100;
  const matched = transactions.filter((transaction) => transaction.status === 'matched').length;
  return Math.round(matched / transactions.length * 100);
}

export function withReconciliation(transactions, transactionId, note, status = 'matched') {
  return transactions.map((transaction) => transaction.id === transactionId
    ? {
        ...transaction,
        status,
        reconciliationNote: note.trim(),
        updatedRevision: transaction.updatedRevision + 1
      }
    : transaction
  );
}

export function filterTransactions(transactions, filters) {
  const query = filters.query.trim().toLowerCase();
  return transactions.filter((transaction) => {
    const matchesQuery = !query || [
      transaction.id,
      transaction.reference,
      transaction.counterparty
    ].some((value) => value.toLowerCase().includes(query));
    const matchesDirection = filters.direction === 'all' || transaction.direction === filters.direction;
    const matchesStatus = filters.status === 'all' || transaction.status === filters.status;
    return matchesQuery && matchesDirection && matchesStatus;
  });
}
