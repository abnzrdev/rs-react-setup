// Main App component

import { useState } from 'react';

type Weather = {
  city: string;
  country: string;
  temperature: number;
  description: string;
  icon: string;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
};

function SearchBar({
  city,
  setCity,
  unit,
  setUnit,
}: {
  city: string;
  setCity: (value: string) => void;
  unit: 'metric' | 'imperial';
  setUnit: (value: 'metric' | 'imperial') => void;
}) {
  return (
    <div>
      <input value={city} onChange={(event) => setCity(event.target.value)} />

      <button aria-pressed={unit === 'metric'} onClick={() => setUnit('metric')}>
        Metric (°C)
      </button>

      <button aria-pressed={unit === 'imperial'} onClick={() => setUnit('imperial')}>
        Imperial (°F)
      </button>

      <button onClick={() => alert(city)}>Search</button>
    </div>
  );
}

function WeatherCard({ weather }: { weather: Weather }) {
  return (
    <section>
      <span>{weather.icon}</span>
      <h2>{weather.city}</h2>
      <p>{weather.country}</p>

      <h3>{weather.temperature}°C</h3>
      <p>{weather.description}</p>

      <div>
        <p>Feels like: {weather.feelsLike}°C</p>
        <p>Humidity: {weather.humidity}%</p>
        <p>Wind: {weather.windSpeed} km/h</p>
        <p>Pressure: {weather.pressure} hPa</p>
      </div>

      <button>Save Location</button>
    </section>
  );
}

export function App() {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');

  const sampleWeather: Weather = {
    city: 'Almaty',
    country: 'Kazakhstan',
    temperature: 18,
    description: 'Partly cloudy',
    icon: '🌤️',
    feelsLike: 17,
    humidity: 56,
    windSpeed: 12,
    pressure: 1018,
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar city={city} setCity={setCity} unit={unit} setUnit={setUnit} />
      <WeatherCard weather={sampleWeather} />
      <p>Current City: {city}</p>
      <p>Current Unit: {unit}</p>
    </main>
  );
}
