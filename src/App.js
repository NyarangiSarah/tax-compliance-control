import { html, React } from './ui.js';
import { createTaxService } from './services/taxService.js';
import { filterTransactions } from './domain/reconciliation.js';
import { useTaxSnapshot } from './hooks/useTaxSnapshot.js';
import { useReviewPreferences } from './hooks/useReviewPreferences.js';
import { SiteHeader } from './components/SiteHeader.js';
import { PeriodSelector } from './components/PeriodSelector.js';
import { LiabilityOverview } from './components/LiabilityOverview.js';
import { ReadinessPanel } from './components/ReadinessPanel.js';
import { TransactionFilters } from './components/TransactionFilters.js';
import { TransactionTable } from './components/TransactionTable.js';
import { TransactionReviewPanel } from './components/TransactionReviewPanel.js';
import { WithholdingPanel } from './components/WithholdingPanel.js';
import { PaymentPanel } from './components/PaymentPanel.js';
import { AuditLog } from './components/AuditLog.js';
import { LiveStatus } from './components/LiveStatus.js';
import { ToastRegion } from './components/ToastRegion.js';

export function App() {
  const service = React.useMemo(() => createTaxService(), []);
  const { snapshot, loading, refreshing, error, refresh, replaceSnapshot } = useTaxSnapshot(service);
  const [preferences, setPreference] = useReviewPreferences();
  const [selectedTransactionId, setSelectedTransactionId] = React.useState('');
  const [saving, setSaving] = React.useState(false);
  const [reconcilingId, setReconcilingId] = React.useState('');
  const [toast, setToast] = React.useState('');

  React.useEffect(() => {
    if (!snapshot || selectedTransactionId) return;
    const firstReview = snapshot.transactions.find((item) => item.status === 'review');
    setSelectedTransactionId(firstReview?.id || snapshot.transactions[0]?.id || '');
  }, [snapshot, selectedTransactionId]);

  const activePeriod = snapshot?.taxPeriods.find((period) => period.id === snapshot.activePeriodId);
  const visibleTransactions = snapshot
    ? filterTransactions(snapshot.transactions, preferences)
    : [];
  const selectedTransaction = snapshot?.transactions.find(
    (item) => item.id === selectedTransactionId
  ) || null;

  const handlePeriodChange = React.useCallback(async (periodId) => {
    const next = await service.setPeriod(periodId);
    replaceSnapshot(next);
    setToast(`Opened ${periodId} filing period.`);
  }, [service, replaceSnapshot]);

  const handleSaveReconciliation = React.useCallback(async (transactionId, note) => {
    setSaving(true);
    try {
      const next = await service.saveReconciliation(transactionId, note);
      replaceSnapshot(next);
      setToast(`${transactionId} reconciliation saved.`);
    } finally {
      setSaving(false);
    }
  }, [service, replaceSnapshot]);

  const handleReturnToReview = React.useCallback(async (transactionId) => {
    setSaving(true);
    try {
      const next = await service.markForReview(transactionId);
      replaceSnapshot(next);
      setToast(`${transactionId} returned to review.`);
    } finally {
      setSaving(false);
    }
  }, [service, replaceSnapshot]);

  const handlePayment = React.useCallback(async (candidateId) => {
    setReconcilingId(candidateId);
    try {
      const next = await service.reconcilePayment(candidateId);
      replaceSnapshot(next);
      setToast('Tax payment reconciled.');
    } catch (reason) {
      setToast(reason instanceof Error ? reason.message : 'Payment reconciliation failed.');
    } finally {
      setReconcilingId('');
    }
  }, [service, replaceSnapshot]);

  if (loading) {
    return html`
      <main id="main-content" className="app-shell">
        <div className="loading-card" role="status">Loading tax workspace…</div>
      </main>
    `;
  }

  if (!snapshot || !activePeriod) {
    return html`
      <main id="main-content" className="app-shell">
        <div className="error-card" role="alert">${error || 'Tax workspace is unavailable.'}</div>
      </main>
    `;
  }

  return html`
    <main id="main-content" className="app-shell">
      <${SiteHeader}
        profile=${snapshot.taxProfile}
        period=${activePeriod}
        refreshing=${refreshing}
        onRefresh=${refresh}
      />
      ${error && html`<p className="error-banner" role="alert">${error}</p>`}
      <${PeriodSelector}
        periods=${snapshot.taxPeriods}
        activePeriodId=${snapshot.activePeriodId}
        onChange=${handlePeriodChange}
      />

      <div className="top-grid">
        <${LiabilityOverview} snapshot=${snapshot} />
        <${ReadinessPanel} snapshot=${snapshot} />
      </div>

      <div className="main-grid">
        <div className="primary-column">
          <section className="panel transaction-panel" aria-labelledby="transactions-title">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Source review</p>
                <h2 id="transactions-title">Transactions</h2>
              </div>
              <span className="status-pill neutral">Revision ${snapshot.refreshRevision}</span>
            </div>
            <${TransactionFilters}
              filters=${preferences}
              onChange=${setPreference}
              visibleCount=${visibleTransactions.length}
              totalCount=${snapshot.transactions.length}
            />
            <${TransactionTable}
              transactions=${visibleTransactions}
              selectedId=${selectedTransactionId}
              onSelect=${setSelectedTransactionId}
            />
          </section>

          <${WithholdingPanel}
            withholdingItems=${snapshot.withholdingItems}
            payrollRows=${snapshot.payrollRows}
          />
          <${PaymentPanel}
            snapshot=${snapshot}
            reconcilingId=${reconcilingId}
            onReconcile=${handlePayment}
          />
          <${AuditLog}
            events=${snapshot.auditEvents}
            filter=${preferences.auditFilter}
            onFilterChange=${(value) => setPreference('auditFilter', value)}
          />
        </div>

        <aside className="review-column" aria-label="Selected transaction review">
          <${TransactionReviewPanel}
            transaction=${selectedTransaction}
            saving=${saving}
            onSave=${handleSaveReconciliation}
            onReturnToReview=${handleReturnToReview}
          />
        </aside>
      </div>

      <${LiveStatus}
        refreshing=${refreshing}
        saving=${saving}
        reconcilingId=${reconcilingId}
      />
      <${ToastRegion} message=${toast} onClear=${() => setToast('')} />
    </main>
  `;
}
