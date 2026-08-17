import { html } from '../ui.js';

export function PeriodSelector({ periods, activePeriodId, onChange }) {
  const active = periods.find((item) => item.id === activePeriodId);

  return html`
    <section className="period-bar" aria-label="Tax period controls">
      <label>
        <span>Filing period</span>
        <select value=${activePeriodId} onChange=${(event) => onChange(event.target.value)}>
          ${periods.map((period) => html`
            <option value=${period.id} key=${period.id}>${period.label}</option>
          `)}
        </select>
      </label>
      <div>
        <span>Due date</span>
        <strong>${active?.dueDate || '—'}</strong>
      </div>
    </section>
  `;
}
