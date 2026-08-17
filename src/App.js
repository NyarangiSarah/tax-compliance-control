import { html } from './ui.js';

export function App() {
  return html`
    <main id="main-content" className="app-shell">
      <header>
        <p>Tax compliance control</p>
        <h1>TaxLedger</h1>
      </header>
      <section aria-label="Workspace status">
        <h2>Period review</h2>
        <p>Loading configured tax records and reconciliation controls.</p>
      </section>
    </main>
  `;
}
