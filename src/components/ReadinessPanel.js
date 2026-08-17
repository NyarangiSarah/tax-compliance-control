import { html } from '../ui.js';
import { filingReadiness } from '../domain/readiness.js';

export function ReadinessPanel({ snapshot }) {
  const readiness = filingReadiness(snapshot);

  return html`
    <section className="panel" aria-labelledby="readiness-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Filing gate</p>
          <h2 id="readiness-title">Readiness</h2>
        </div>
        <span className=${`score-ring ${readiness.readyToFile ? 'complete' : ''}`}>
          ${readiness.score}%
        </span>
      </div>
      <ul className="check-list">
        ${readiness.checks.map((check) => html`
          <li key=${check.id}>
            <span className=${`check-marker ${check.passed ? 'passed' : 'pending'}`} aria-hidden="true">
              ${check.passed ? '✓' : '!'}
            </span>
            <div>
              <strong>${check.label}</strong>
              <span>${check.detail}</span>
            </div>
          </li>
        `)}
      </ul>
      <p className="readiness-note">
        ${readiness.readyToFile
          ? 'All configured filing checks are complete.'
          : 'Resolve the remaining checks before final filing review.'}
      </p>
    </section>
  `;
}
