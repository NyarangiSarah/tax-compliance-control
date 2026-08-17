import { html } from '../ui.js';

export function SiteHeader({ profile, period, refreshing, onRefresh }) {
  const statusClass = period.status === 'filed'
    ? 'ok'
    : period.status === 'review'
      ? 'warning'
      : 'neutral';

  return html`
    <header className="site-header">
      <div>
        <p className="eyebrow">Tax compliance control</p>
        <h1>${profile.entityName}</h1>
        <p className="muted">Registration ${profile.registrationRef} · ${profile.currency}</p>
      </div>
      <div className="header-actions">
        <span className=${`status-pill ${statusClass}`}>${period.status}</span>
        <button type="button" className="secondary" onClick=${onRefresh} disabled=${refreshing}>
          ${refreshing ? 'Refreshing…' : 'Refresh period'}
        </button>
      </div>
    </header>
  `;
}
