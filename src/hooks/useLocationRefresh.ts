import { useState, useEffect } from 'react';
import { fetchWeather } from '../weatherApi';
import type { SavedLocation } from '../savedLocations';

type Update = (id: string, changes: Partial<SavedLocation>) => void;

export function useLocationRefresh(location: SavedLocation, update: Update) {
  const [request, setRequest] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const { id, name, latitude, longitude } = location;

  useEffect(() => {
    if (request === 0) return;

    const controller = new AbortController();

    fetchWeather({ name, country: '', latitude, longitude }, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;

        update(id, {
          status: 'success',
          error: '',
          weather: {
            tempC: result.temperature,
            code: result.code,
            fetchedAt: result.fetchedAt,
          },
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        update(id, {
          status: 'error',
          error: err instanceof Error ? err.message : 'Refresh failed.',
        });
      })
      .finally(() => {
        if (!controller.signal.aborted) setRefreshing(false);
      });

    return () => controller.abort();
  }, [request, id, name, latitude, longitude, update]);

  function refresh() {
    setRefreshing(true);
    update(id, { error: '' });
    setRequest((previous) => previous + 1);
  }

  return { refresh, refreshing };
}
