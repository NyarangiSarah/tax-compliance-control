let sequence = 410;

export const initialAuditEvents = [
  {
    id: 'AUD-406',
    type: 'review',
    actor: 'M. Kilonzo',
    message: 'August transaction review opened.',
    timestamp: '2026-08-17T07:45:00.000Z'
  },
  {
    id: 'AUD-407',
    type: 'reconciliation',
    actor: 'TaxLedger engine',
    message: 'Five transactions marked for supporting review.',
    timestamp: '2026-08-17T07:48:00.000Z'
  },
  {
    id: 'AUD-408',
    type: 'payment',
    actor: 'A. Naliaka',
    message: 'Tax reserve payment PAY-1181 confirmed.',
    timestamp: '2026-08-17T08:02:00.000Z'
  },
  {
    id: 'AUD-409',
    type: 'withholding',
    actor: 'M. Kilonzo',
    message: 'Supplier withholding schedule checked against ledger.',
    timestamp: '2026-08-17T08:14:00.000Z'
  },
  {
    id: 'AUD-410',
    type: 'period',
    actor: 'A. Naliaka',
    message: 'August filing workspace moved to active review.',
    timestamp: '2026-08-17T08:28:00.000Z'
  }
];

export function makeAuditEvent(type, actor, message) {
  sequence += 1;
  return {
    id: `AUD-${sequence}`,
    type,
    actor,
    message,
    timestamp: new Date(Date.parse('2026-08-17T08:30:00.000Z') + sequence * 1100).toISOString()
  };
}

export function prependAudit(events, event) {
  return [event, ...events].slice(0, 50);
}
