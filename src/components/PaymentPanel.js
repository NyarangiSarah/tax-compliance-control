import { html } from '../ui.js';
import { filingLiability } from '../domain/taxCalculations.js';
import { paymentMatchCandidates } from '../domain/payments.js';

const money = new Intl.NumberFormat('en', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0
});

export function PaymentPanel({ snapshot, reconcilingId, onReconcile }) {
  const liability = filingLiability(snapshot);
  const candidates = paymentMatchCandidates(liability.balanceDue, snapshot.paymentCandidates);

  return html`
    <section className="panel" aria-labelledby="payment-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Cash reconciliation</p>
          <h2 id="payment-title">Payment candidates</h2>
        </div>
      </div>
      <p className="muted">Ranked against the current ${money.format(liability.balanceDue)} balance due.</p>
      <div className="payment-list">
        ${candidates.map((candidate) => html`
          <article className="payment-row" key=${candidate.id}>
            <div>
              <strong>${candidate.narration}</strong>
              <span>${candidate.date} · ${candidate.accountId}</span>
            </div>
            <div>
              <strong>${money.format(candidate.amount)}</strong>
              <span>${money.format(candidate.difference)} difference</span>
            </div>
            <button
              type="button"
              className="secondary"
              disabled=${reconcilingId === candidate.id}
              onClick=${() => onReconcile(candidate.id)}
            >
              ${reconcilingId === candidate.id ? 'Reconciling…' : 'Reconcile'}
            </button>
          </article>
        `)}
      </div>
    </section>
  `;
}
