export function filingReadiness({ transactions, withholdingItems, payrollRows, payments }) {
  const checks = [
    {
      id: 'transaction-reviews',
      label: 'Transaction exceptions cleared',
      passed: transactions.every((item) => item.status !== 'review'),
      detail: `${transactions.filter((item) => item.status === 'review').length} transaction reviews remain`
    },
    {
      id: 'withholding-certificates',
      label: 'Withholding records complete',
      passed: withholdingItems.every((item) => item.certificate === 'ready'),
      detail: `${withholdingItems.filter((item) => item.certificate !== 'ready').length} withholding records need attention`
    },
    {
      id: 'payroll-review',
      label: 'Payroll schedule reviewed',
      passed: payrollRows.every((item) => item.status === 'ready'),
      detail: `${payrollRows.filter((item) => item.status !== 'ready').length} payroll rows need review`
    },
    {
      id: 'payment-reference',
      label: 'Tax payment reference recorded',
      passed: payments.some((payment) => payment.status === 'confirmed'),
      detail: payments.some((payment) => payment.status === 'confirmed')
        ? 'At least one confirmed payment is reconciled'
        : 'No confirmed tax payment is reconciled'
    }
  ];
  const passed = checks.filter((check) => check.passed).length;

  return {
    checks,
    passed,
    total: checks.length,
    score: Math.round(passed / checks.length * 100),
    readyToFile: passed === checks.length
  };
}
