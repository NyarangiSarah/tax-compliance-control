import { html } from '../ui.js';

export function TransactionFilters({ filters, onChange, visibleCount, totalCount }) {
  return html`
    <div className="filter-bar">
      <label className="search-field">
        <span>Search transactions</span>
        <input
          type="search"
          value=${filters.query}
          placeholder="Reference, counterparty, or ID"
          onInput=${(event) => onChange('query', event.target.value)}
        />
      </label>
      <label>
        <span>Direction</span>
        <select value=${filters.direction} onChange=${(event) => onChange('direction', event.target.value)}>
          <option value="all">All</option>
          <option value="sale">Sales</option>
          <option value="purchase">Purchases</option>
        </select>
      </label>
      <label>
        <span>Status</span>
        <select value=${filters.status} onChange=${(event) => onChange('status', event.target.value)}>
          <option value="all">All</option>
          <option value="matched">Matched</option>
          <option value="review">Review</option>
        </select>
      </label>
      <p className="filter-count">${visibleCount} of ${totalCount}</p>
    </div>
  `;
}
