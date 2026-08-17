import { html, React } from '../ui.js';

export function ToastRegion({ message, onClear }) {
  React.useEffect(() => {
    if (!message) return undefined;
    const timer = globalThis.setTimeout(onClear, 4200);
    return () => globalThis.clearTimeout(timer);
  }, [message, onClear]);

  if (!message) return null;
  return html`<div className="toast" role="status" aria-live="polite">${message}</div>`;
}
