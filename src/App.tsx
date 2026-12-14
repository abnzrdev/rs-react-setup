// Main App component

import { useState } from 'react';

function SearchBar({ city, setCity }: { city: string; setCity: (value: string) => void }) {
  return (
    <div>
      <input value={city} onChange={(event) => setCity(event.target.value)} />

      <button onClick={() => alert(city)}>search</button>
    </div>
  );
}

export function App() {
  const [city, setCity] = useState('');

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar city={city} setCity={setCity} />
      <p>Current City; {city}</p>
    </main>
  );
}
