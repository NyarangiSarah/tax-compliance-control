export const taxProfile = {
  entityId: 'ntl-2026',
  entityName: 'Northstar Trading Cooperative',
  registrationRef: 'NTC-482-AX',
  currency: 'KES',
  accountingBasis: 'invoice',
  configuredRules: {
    consumptionTaxRate: 0.16,
    reducedTaxRate: 0.08,
    withholdingRate: 0.05,
    payrollWithholdingRate: 0.12
  }
};

export const taxPeriods = [
  { id: '2026-08', label: 'August 2026', start: '2026-08-01', end: '2026-08-31', dueDate: '2026-09-20', status: 'open' },
  { id: '2026-07', label: 'July 2026', start: '2026-07-01', end: '2026-07-31', dueDate: '2026-08-20', status: 'review' },
  { id: '2026-06', label: 'June 2026', start: '2026-06-01', end: '2026-06-30', dueDate: '2026-07-20', status: 'filed' },
  { id: '2026-05', label: 'May 2026', start: '2026-05-01', end: '2026-05-31', dueDate: '2026-06-20', status: 'filed' }
];

export const accounts = [
  { id: 'bank-main', label: 'Main operating account', ending: '4821' },
  { id: 'bank-tax', label: 'Tax reserve account', ending: '7714' },
  { id: 'wallet', label: 'Business settlement wallet', ending: '2249' }
];

export const filingTypes = [
  { id: 'consumption', label: 'Consumption tax return' },
  { id: 'withholding', label: 'Supplier withholding return' },
  { id: 'payroll', label: 'Payroll withholding schedule' }
];
