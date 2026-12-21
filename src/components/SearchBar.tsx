import { useState } from 'react';
import type { FormEvent } from 'react';

type SearchBarProps = {
  initialValue: string;
  onSearch: (value: string) => void;
};

export function SearchBar({ initialValue, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);

  // Submit the search when the user clicks the button or presses Enter.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="character-search">Search characters</label>

      <input
        id="character-search"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Enter a character name..."
      />

      <button type="submit">Search</button>
    </form>
  );
}
