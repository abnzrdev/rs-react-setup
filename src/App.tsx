// Main App component

import { useState, useEffect } from 'react';
import { searchWeather } from './weatherApi';
import type { Weather, Units } from './weatherApi';

function SearchBar({
  city,
  setCity,
  unit,
  setUnit,
  onSearch,
}: {
  city: string;
  setCity: (value: string) => void;
  unit: Units;
  setUnit: (value: Units) => void;
  onSearch: () => void;
}) {
  return (
    <div>
      <input
        aria-label="City"
        placeholder="Enter a city"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />

      <button aria-pressed={unit === 'metric'} onClick={() => setUnit('metric')}>
        Metric (°C)
      </button>

      <button aria-pressed={unit === 'imperial'} onClick={() => setUnit('imperial')}>
        Imperial (°F)
      </button>

      <button onClick={onSearch}>Search</button>
    </div>
  );
}

function WeatherCard({ weather, unit }: { weather: Weather; unit: Units }) {
  const temperature = (value: number) =>
    unit === 'metric' ? `${value.toFixed(1)}°C` : `${(value * 1.8 + 32).toFixed(1)}°F`;

  const wind =
    unit === 'metric'
      ? `${weather.windSpeed} km/h`
      : `${(weather.windSpeed / 1.609344).toFixed(1)} mph`;

  return (
    <section>
      <span>{weather.icon}</span>
      <h2>{weather.city}</h2>
      <p>{weather.country}</p>

      <h3>{temperature(weather.temperature)}</h3>
      <p>{weather.description}</p>

      <div>
        <p>Feels like: {temperature(weather.feelsLike)}</p>
        <p>Humidity: {weather.humidity}%</p>
        <p>Wind: {wind}</p>
        <p>Pressure: {weather.pressure} hPa</p>
      </div>

      <button>Save Location</button>
    </section>
  );
}

export function App() {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  const [query, setQuery] = useState<{
    city: string;
    unit: Units;
  } | null>(null);

  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleSearch() {
    const trimmedCity = city.trim();

    if (!trimmedCity || !/\p{L}/u.test(trimmedCity)) {
      setError('Please enter a valid city name.');
      setWeather(null);
      setLoading(false);
      setQuery(null);
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);
    setQuery({ city: trimmedCity, unit });
  }

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();

    searchWeather(query.city, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setWeather(result);
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Something went wrong.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [query]);

  return (
    <main>
      <h1>Weather Dashboard</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        unit={unit}
        setUnit={setUnit}
        onSearch={handleSearch}
      />

      {loading && <p>Loading weather...</p>}

      {error && <p role="alert">{error}</p>}

      {weather && query && !loading && <WeatherCard weather={weather} unit={query.unit} />}
    </main>
  );
}
