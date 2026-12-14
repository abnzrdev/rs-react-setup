import { getWeatherIcon, getIcon } from './weatherIcons';
// Main App component

import { useState } from 'react';
import type { Weather, Units } from './weatherApi';
import type { SavedLocation } from './savedLocations';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { useSavedLocations } from './hooks/useSavedLocations';
import { useLocationRefresh } from './hooks/useLocationRefresh';
import { ErrorBoundary } from './ErrorBoundary';
import { ErrorTrigger } from './ErrorTrigger';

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
    <div className="search-bar">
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

      <button onClick={onSearch}>
        <img className="ui-icon" src={getIcon('search')} alt="" />
        Search
      </button>
    </div>
  );
}

function WeatherCard({
  weather,
  unit,
  onSave,
}: {
  weather: Weather;
  unit: Units;
  onSave: () => void;
}) {
  const temperature = (value: number) =>
    unit === 'metric' ? `${value.toFixed(1)}°C` : `${(value * 1.8 + 32).toFixed(1)}°F`;

  const wind =
    unit === 'metric'
      ? `${weather.windSpeed} km/h`
      : `${(weather.windSpeed / 1.609344).toFixed(1)} mph`;

  return (
    <section className="weather-card">
      <img className="weather-icon" src={getWeatherIcon(weather.code)} alt={weather.description} />
      <h2>{weather.city}</h2>
      <p>{weather.country}</p>

      <h3>{temperature(weather.temperature)}</h3>
      <p>{weather.description}</p>

      <div className="weather-details">
        <p>
          <img className="metric-icon" src={getIcon('thermometer')} alt="" />
          <span>
            Feels like<strong>{temperature(weather.feelsLike)}</strong>
          </span>
        </p>
        <p>
          <img className="metric-icon" src={getIcon('droplet')} alt="" />
          <span>
            Humidity<strong>{weather.humidity}%</strong>
          </span>
        </p>
        <p>
          <img className="metric-icon" src={getIcon('wind')} alt="" />
          <span>
            Wind<strong>{wind}</strong>
          </span>
        </p>
        <p>
          <img className="metric-icon" src={getIcon('gauge')} alt="" />
          <span>
            Pressure<strong>{weather.pressure} hPa</strong>
          </span>
        </p>
      </div>

      <button onClick={onSave}>
        <img className="ui-icon" src={getIcon('bookmark')} alt="" />
        Save Location
      </button>
    </section>
  );
}

type UpdateLocation = (id: string, changes: Partial<SavedLocation>) => void;

function SavedLocationItem({
  location,
  onRemove,
  onUpdate,
}: {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onUpdate: UpdateLocation;
}) {
  const { refresh, refreshing } = useLocationRefresh(location, onUpdate);

  return (
    <li className="saved-location">
      <img
        className="saved-weather-icon"
        src={getWeatherIcon(location.weather?.code ?? 3)}
        alt=""
      />
      <h3>{location.name}</h3>

      {location.weather && (
        <p>
          {location.units === 'metric'
            ? `${location.weather.tempC.toFixed(1)}°C`
            : `${(location.weather.tempC * 1.8 + 32).toFixed(1)}°F`}
        </p>
      )}

      <p>Units: {location.units}</p>

      {location.weather && (
        <p>Updated: {new Date(location.weather.fetchedAt).toLocaleTimeString()}</p>
      )}

      {refreshing && <p>Refreshing...</p>}

      {!refreshing && location.status === 'error' && <p role="alert">{location.error}</p>}

      <button className="refresh-button" onClick={refresh} disabled={refreshing}>
        <img className="ui-icon" src={getIcon('refresh-cw')} alt="" /> Refresh
      </button>

      <button className="remove-button" onClick={() => onRemove(location.id)}>
        <img className="ui-icon" src={getIcon('trash-2')} alt="" /> Remove
      </button>
    </li>
  );
}

function SavedLocations({
  locations,
  onRemove,
  onUpdate,
}: {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onUpdate: UpdateLocation;
}) {
  return (
    <section className="saved-locations">
      <h2>Saved Locations</h2>

      {locations.length === 0 && <p>No saved locations yet.</p>}

      <ul>
        {locations.map((location) => (
          <SavedLocationItem
            key={location.id}
            location={location}
            onRemove={onRemove}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
    </section>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <WeatherDashboard />
    </ErrorBoundary>
  );
}

function WeatherDashboard() {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  const { query, weather, loading, error, search } = useWeatherSearch();
  const { savedLocations, save, remove, update } = useSavedLocations();

  return (
    <main className="dashboard">
      <h1>Weather Dashboard</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        unit={unit}
        setUnit={setUnit}
        onSearch={() => search(city, unit)}
      />

      {loading && <p>Loading weather...</p>}

      {error && <p role="alert">{error}</p>}

      {weather && query && !loading && (
        <WeatherCard weather={weather} unit={query.unit} onSave={() => save(weather, query.unit)} />
      )}

      <SavedLocations locations={savedLocations} onRemove={remove} onUpdate={update} />

      <ErrorTrigger />
    </main>
  );
}
