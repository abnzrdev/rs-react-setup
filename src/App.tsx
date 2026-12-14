// Main App component

import { useState } from 'react';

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

export function App() {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar city={city} setCity={setCity} unit={unit} setUnit={setUnit} />
      <p>Current City: {city}</p>
      <p>Current Unit: {unit}</p>
    </main>
  );
}
