import { html } from '../ui.js';
import { filingLiability } from '../domain/taxCalculations.js';

const currency = new Intl.NumberFormat('en', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0
});

export function LiabilityOverview({ snapshot }) {
  const liability = filingLiability(snapshot);
  const cards = [
    ['Output tax', liability.consumption.outputTax],
    ['Input tax', liability.consumption.inputTax],
    ['Supplier withholding', liability.supplier.withheld],
    ['Payroll withholding', liability.payroll.withholding],
    ['Confirmed payments', liability.paid],
    ['Balance due', liability.balanceDue]
  ];

  return html`
    <section className="panel" aria-labelledby="liability-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Period position</p>
          <h2 id="liability-title">Liability overview</h2>
        </div>
        <span className=${`status-pill ${liability.balanceDue > 0 ? 'warning' : 'ok'}`}>
          ${currency.format(liability.balanceDue)}
        </span>
      </div>
      <div className="metric-grid">
        ${cards.map(([label, value]) => html`
          <article className="metric-card" key=${label}>
            <span>${label}</span>
            <strong>${currency.format(value)}</strong>
          </article>
        `)}
      </div>
    </section>
  `;
}
