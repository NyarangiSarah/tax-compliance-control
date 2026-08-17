import { html } from '../ui.js';

export function AuditLog({ events, filter, onFilterChange }) {
  const visible = filter === 'all' ? events : events.filter((event) => event.type === filter);

  return html`
    <section className="panel" aria-labelledby="audit-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Audit trail</p>
          <h2 id="audit-title">Review activity</h2>
        </div>
        <label className="inline-field">
          <span>Filter activity</span>
          <select value=${filter} onChange=${(event) => onFilterChange(event.target.value)}>
            <option value="all">All activity</option>
            <option value="review">Review</option>
            <option value="reconciliation">Reconciliation</option>
            <option value="payment">Payment</option>
            <option value="withholding">Withholding</option>
            <option value="period">Period</option>
          </select>
        </label>
      </div>
      <ol className="audit-list">
        ${visible.slice(0, 14).map((event) => html`
          <li key=${event.id}>
            <span className=${`audit-type ${event.type}`}>${event.type}</span>
            <div>
              <strong>${event.message}</strong>
              <span>
                ${event.actor} · ${new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </li>
        `)}
      </ol>
      ${visible.length === 0 && html`<p className="empty-state">No audit events match this filter.</p>`}
    </section>
  `;
}
