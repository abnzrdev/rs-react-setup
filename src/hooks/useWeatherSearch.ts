import { useState, useEffect } from 'react';
import { searchWeather } from '../weatherApi';
import type { Weather, Units } from '../weatherApi';

type Query = {
  city: string;
  unit: Units;
};

export function useWeatherSearch() {
  const [query, setQuery] = useState<Query | null>(null);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function search(city: string, unit: Units) {
    const trimmedCity = city.trim();
    setWeather(null);

    if (!trimmedCity || !/\p{L}/u.test(trimmedCity)) {
      setError('Please enter a valid city name.');
      setLoading(false);
      setQuery(null);
      return;
    }

    setLoading(true);
    setError('');
    setQuery({ city: trimmedCity, unit });
  }

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();

    searchWeather(query.city, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setWeather(result);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Something went wrong.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [query]);

  return { query, weather, loading, error, search };
}
