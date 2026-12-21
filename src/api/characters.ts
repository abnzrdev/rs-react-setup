import type { Character, CharacterResponse } from '../types/character';

const API_URL = 'https://rickandmortyapi.com/api/character';

// Fetch one page of characters and optionally filter by name.
export async function getCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharacterResponse> {
  const params = new URLSearchParams({ page: String(page) });

  if (search.trim()) {
    params.set('name', search.trim());
  }

  const response = await fetch(`${API_URL}?${params.toString()}`, {
    signal,
  });

  // The API returns 404 when a search has no matching characters.
  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 1,
        next: null,
        prev: null,
      },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error('Unable to load characters. Please try again.');
  }

  return (await response.json()) as CharacterResponse;
}

// Fetch one character independently, so direct URLs also work.
export async function getCharacter(id: string, signal?: AbortSignal): Promise<Character> {
  if (!/^\d+$/u.test(id)) {
    throw new Error('Invalid character ID.');
  }

  const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Unable to load this character.');
  }

  return (await response.json()) as Character;
}
