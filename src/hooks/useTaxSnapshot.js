import { React } from '../ui.js';

export function useTaxSnapshot(service) {
  const [snapshot, setSnapshot] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [error, setError] = React.useState('');

  const replaceSnapshot = React.useCallback((next) => {
    setSnapshot(next);
    setError('');
    return next;
  }, []);

  const refresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const next = await service.refreshPeriod();
      replaceSnapshot(next);
      return next;
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Period refresh failed.');
      return null;
    } finally {
      setRefreshing(false);
    }
  }, [service, replaceSnapshot]);

  React.useEffect(() => {
    let active = true;
    service.readSnapshot()
      .then((next) => {
        if (active) replaceSnapshot(next);
      })
      .catch((reason) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Tax workspace failed to load.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const timer = globalThis.setInterval(() => {
      service.refreshPeriod()
        .then((next) => {
          if (active) replaceSnapshot(next);
        })
        .catch(() => {});
    }, 10_000);

    return () => {
      active = false;
      globalThis.clearInterval(timer);
    };
  }, [service, replaceSnapshot]);

  return { snapshot, loading, refreshing, error, refresh, replaceSnapshot };
}
