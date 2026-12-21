import { useEffect, useState } from 'react';
import { getCharacters } from '../api/characters';
import type { CharacterResponse } from '../types/character';

export function useCharacters(page: number, search: string) {
  const [data, setData] = useState<CharacterResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacters() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await getCharacters(page, search, controller.signal);

        setData(result);
      } catch (caughtError: unknown) {
        if (caughtError instanceof Error && caughtError.name === 'AbortError') {
          return;
        }

        setError(caughtError instanceof Error ? caughtError.message : 'Something went wrong.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadCharacters();

    // Cancel the previous request when page or search changes.
    return () => controller.abort();
  }, [page, search]);

  return {
    characters: data?.results ?? [],
    totalPages: data?.info.pages ?? 1,
    isLoading,
    error,
  };
}
