import { html } from '../ui.js';

export function LiveStatus({ refreshing, saving, reconcilingId }) {
  const text = saving
    ? 'Saving transaction reconciliation.'
    : reconcilingId
      ? 'Reconciling tax payment.'
      : refreshing
        ? 'Refreshing filing period.'
        : 'Tax workspace ready.';

  return html`
    <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      ${text}
    </p>
  `;
}
