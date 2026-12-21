import { useEffect, useState } from 'react';
import { getCharacter } from '../api/characters';
import type { Character } from '../types/character';

export function useCharacterDetail(id: string | undefined) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacter() {
      if (!id) {
        setError('Character ID is missing.');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);
      setCharacter(null);

      try {
        const result = await getCharacter(id, controller.signal);
        setCharacter(result);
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

    loadCharacter();

    return () => controller.abort();
  }, [id]);

  return { character, isLoading, error };
}
