import { html } from '../ui.js';
import { withholdingSummary, payrollSummary } from '../domain/taxCalculations.js';

const money = new Intl.NumberFormat('en', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0
});

export function WithholdingPanel({ withholdingItems, payrollRows }) {
  const supplier = withholdingSummary(withholdingItems);
  const payroll = payrollSummary(payrollRows);

  return html`
    <section className="panel" aria-labelledby="withholding-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Schedules</p>
          <h2 id="withholding-title">Withholding</h2>
        </div>
      </div>
      <div className="split-summary">
        <article>
          <span>Supplier withholding</span>
          <strong>${money.format(supplier.withheld)}</strong>
          <small>${supplier.exceptions} records need attention</small>
        </article>
        <article>
          <span>Payroll withholding</span>
          <strong>${money.format(payroll.withholding)}</strong>
          <small>${payroll.reviewCount} payroll rows need review</small>
        </article>
      </div>
      <ul className="compact-list">
        ${withholdingItems.slice(0, 5).map((item) => html`
          <li key=${item.id}>
            <div><strong>${item.payee}</strong><span>${item.category}</span></div>
            <div className="number"><strong>${money.format(item.withheld)}</strong><span>${item.certificate}</span></div>
          </li>
        `)}
      </ul>
    </section>
  `;
}
