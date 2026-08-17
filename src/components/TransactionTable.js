import { html } from '../ui.js';

const money = new Intl.NumberFormat('en', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0
});

export function TransactionTable({ transactions, selectedId, onSelect }) {
  return html`
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Reference</th>
            <th scope="col">Counterparty</th>
            <th scope="col">Direction</th>
            <th scope="col" className="number">Net</th>
            <th scope="col" className="number">Tax</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          ${transactions.map((transaction) => html`
            <tr
              key=${transaction.id}
              className=${selectedId === transaction.id ? 'selected-row' : ''}
              onClick=${() => onSelect(transaction.id)}
            >
              <td>${transaction.date.slice(5)}</td>
              <td>
                <button
                  type="button"
                  className="row-button"
                  onClick=${(event) => {
                    event.stopPropagation();
                    onSelect(transaction.id);
                  }}
                >
                  ${transaction.reference}
                </button>
                <small>${transaction.id}</small>
              </td>
              <td>${transaction.counterparty}</td>
              <td><span className=${`direction-tag ${transaction.direction}`}>${transaction.direction}</span></td>
              <td className="number">${money.format(transaction.net)}</td>
              <td className="number">${money.format(transaction.tax)}</td>
              <td><span className=${`status-dot ${transaction.status}`}>${transaction.status}</span></td>
            </tr>
          `)}
        </tbody>
      </table>
      ${transactions.length === 0 && html`
        <p className="empty-state">No transactions match the current filters.</p>
      `}
    </div>
  `;
}
