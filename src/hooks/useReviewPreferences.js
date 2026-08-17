import { React } from '../ui.js';

const key = 'taxledger.review-preferences.v1';
const defaults = {
  query: '',
  direction: 'all',
  status: 'all',
  auditFilter: 'all'
};

function readPreferences() {
  try {
    const parsed = JSON.parse(globalThis.localStorage?.getItem(key) || '{}');
    return {
      query: typeof parsed.query === 'string' ? parsed.query : '',
      direction: ['all', 'sale', 'purchase'].includes(parsed.direction) ? parsed.direction : 'all',
      status: ['all', 'matched', 'review'].includes(parsed.status) ? parsed.status : 'all',
      auditFilter: ['all', 'review', 'reconciliation', 'payment', 'withholding', 'period'].includes(parsed.auditFilter)
        ? parsed.auditFilter
        : 'all'
    };
  } catch {
    return defaults;
  }
}

export function useReviewPreferences() {
  const [preferences, setPreferences] = React.useState(readPreferences);

  React.useEffect(() => {
    try {
      globalThis.localStorage?.setItem(key, JSON.stringify(preferences));
    } catch {
      // Storage is optional; controls continue to work in memory.
    }
  }, [preferences]);

  const setPreference = React.useCallback((name, value) => {
    setPreferences((current) => ({ ...current, [name]: value }));
  }, []);

  return [preferences, setPreference];
}
