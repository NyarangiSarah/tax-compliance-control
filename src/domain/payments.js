export function paymentMatchCandidates(liabilityBalance, candidates) {
  return candidates
    .map((candidate) => ({
      ...candidate,
      difference: Number(Math.abs(liabilityBalance - candidate.amount).toFixed(2))
    }))
    .sort((a, b) => a.difference - b.difference);
}

export function confirmPayment(payments, candidate) {
  const exists = payments.some(
    (payment) => payment.reference === candidate.narration && payment.amount === candidate.amount
  );
  if (exists) return payments;

  return [
    ...payments,
    {
      id: `PAY-${1200 + payments.length}`,
      date: candidate.date,
      accountId: candidate.accountId,
      reference: candidate.narration,
      amount: candidate.amount,
      status: 'confirmed'
    }
  ];
}
