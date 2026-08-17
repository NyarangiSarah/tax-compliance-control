export const payments = [
  {
    id: 'PAY-1181',
    date: '2026-08-11',
    accountId: 'bank-tax',
    reference: 'TAX-RSV-0811',
    amount: 42000,
    status: 'confirmed'
  },
  {
    id: 'PAY-1182',
    date: '2026-08-19',
    accountId: 'bank-main',
    reference: 'TAX-RSV-0819',
    amount: 36000,
    status: 'pending'
  }
];

export const paymentCandidates = [
  { id: 'BNK-771', date: '2026-08-20', narration: 'Revenue payment 0820', amount: 26800, accountId: 'bank-tax' },
  { id: 'BNK-772', date: '2026-08-22', narration: 'Supplier settlement', amount: 54700, accountId: 'bank-main' },
  { id: 'BNK-773', date: '2026-08-25', narration: 'Revenue reserve transfer', amount: 18200, accountId: 'bank-tax' }
];
