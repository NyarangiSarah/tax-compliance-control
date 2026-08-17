import { html, React } from '../ui.js';

const money = new Intl.NumberFormat('en', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0
});

export function TransactionReviewPanel({ transaction, saving, onSave, onReturnToReview }) {
  const [note, setNote] = React.useState(transaction?.reconciliationNote || '');

  React.useEffect(() => {
    setNote(transaction?.reconciliationNote || '');
  }, [transaction]);

  if (!transaction) {
    return html`
      <section className="panel review-panel" aria-labelledby="review-title">
        <h2 id="review-title">Transaction review</h2>
        <p className="empty-state">
          Select a transaction to inspect its tax treatment and reconciliation evidence.
        </p>
      </section>
    `;
  }

  const dirty = note !== (transaction.reconciliationNote || '');

  return html`
    <section className="panel review-panel" aria-labelledby="review-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">${transaction.id}</p>
          <h2 id="review-title">${transaction.reference}</h2>
        </div>
        <span className=${`status-pill ${transaction.status === 'matched' ? 'ok' : 'warning'}`}>
          ${transaction.status}
        </span>
      </div>

      <dl className="detail-grid">
        <div><dt>Counterparty</dt><dd>${transaction.counterparty}</dd></div>
        <div><dt>Source</dt><dd>${transaction.source}</dd></div>
        <div><dt>Tax class</dt><dd>${transaction.taxClass}</dd></div>
        <div><dt>Gross</dt><dd>${money.format(transaction.gross)}</dd></div>
        <div><dt>Tax amount</dt><dd>${money.format(transaction.tax)}</dd></div>
        <div><dt>Revision</dt><dd>${transaction.updatedRevision}</dd></div>
      </dl>

      <label className="note-field">
        <span>Reconciliation note</span>
        <textarea
          rows="5"
          value=${note}
          onInput=${(event) => setNote(event.target.value)}
          placeholder="Record source evidence, classification reasoning, or matching reference"
        ></textarea>
      </label>

      <div className="review-actions">
        <span className="draft-status">${dirty ? 'Unsaved note' : 'Note saved'}</span>
        ${transaction.status === 'matched' && html`
          <button
            type="button"
            className="secondary"
            disabled=${saving}
            onClick=${() => onReturnToReview(transaction.id)}
          >
            Return to review
          </button>
        `}
        <button
          type="button"
          className="primary"
          disabled=${saving || !dirty || !note.trim()}
          onClick=${() => onSave(transaction.id, note)}
        >
          ${saving ? 'Saving…' : 'Save reconciliation'}
        </button>
      </div>
    </section>
  `;
}
