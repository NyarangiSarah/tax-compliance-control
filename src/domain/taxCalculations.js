export const sumMoney = (items, selector) =>
  Number(items.reduce((sum, item) => sum + selector(item), 0).toFixed(2));

export function transactionTaxSummary(transactions) {
  const sales = transactions.filter((item) => item.direction === 'sale');
  const purchases = transactions.filter((item) => item.direction === 'purchase');
  const outputTax = sumMoney(sales, (item) => item.tax);
  const inputTax = sumMoney(purchases, (item) => item.tax);

  return {
    taxableSales: sumMoney(sales, (item) => item.net),
    taxablePurchases: sumMoney(purchases, (item) => item.net),
    outputTax,
    inputTax,
    netConsumptionTax: Number((outputTax - inputTax).toFixed(2)),
    reviewCount: transactions.filter((item) => item.status === 'review').length
  };
}

export function withholdingSummary(items) {
  return {
    grossPayments: sumMoney(items, (item) => item.gross),
    withheld: sumMoney(items, (item) => item.withheld),
    exceptions: items.filter((item) => item.certificate !== 'ready').length
  };
}

export function payrollSummary(rows) {
  return {
    taxablePayroll: sumMoney(rows, (row) => row.taxablePay),
    withholding: sumMoney(rows, (row) => row.withholding),
    reviewCount: rows.filter((row) => row.status !== 'ready').length
  };
}

export function filingLiability({ transactions, withholdingItems, payrollRows, payments = [] }) {
  const consumption = transactionTaxSummary(transactions);
  const supplier = withholdingSummary(withholdingItems);
  const payroll = payrollSummary(payrollRows);
  const grossLiability = consumption.netConsumptionTax + supplier.withheld + payroll.withholding;
  const paid = sumMoney(payments, (payment) => payment.amount);

  return {
    consumption,
    supplier,
    payroll,
    grossLiability: Number(grossLiability.toFixed(2)),
    paid,
    balanceDue: Number((grossLiability - paid).toFixed(2))
  };
}
