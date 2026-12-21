import { useEffect } from 'react';
import { Outlet, useParams, useSearchParams } from 'react-router';
import { CharacterList } from '../components/CharacterList';
import { Pagination } from '../components/Pagination';
import { SearchBar } from '../components/SearchBar';
import { useCharacters } from '../hooks/useCharacters';

function parsePage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

function useCatalogSearchParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  // The URL controls which page and search results are displayed.
  const page = parsePage(searchParams.get('page'));
  const search = searchParams.get('search') ?? '';

  // Keep page=1 in the URL even on the first visit.
  useEffect(() => {
    if (!searchParams.has('page')) {
      const params = new URLSearchParams(searchParams);
      params.set('page', '1');
      setSearchParams(params, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  function handleSearch(value: string) {
    const params = new URLSearchParams(searchParams);

    // A new search always starts from the first page.
    params.set('page', '1');

    if (value) {
      params.set('search', value);
    } else {
      params.delete('search');
    }

    setSearchParams(params);
  }

  function handlePageChange(nextPage: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(nextPage));
    setSearchParams(params);
  }

  return { searchParams, page, search, handleSearch, handlePageChange };
}

export function CharactersLayout() {
  const { id: selectedId } = useParams();
  const { searchParams, page, search, handleSearch, handlePageChange } = useCatalogSearchParams();
  const { characters, totalPages, isLoading, error } = useCharacters(page, search);

  return (
    <section>
      <h1>Character Catalog</h1>

      <div
        className="character-layout"
        style={{
          display: 'grid',
          gridTemplateColumns: selectedId ? '1fr 1fr' : '1fr',
          gap: '24px',
        }}
      >
        <section aria-label="Character list">
          <SearchBar key={search} initialValue={search} onSearch={handleSearch} />

          {isLoading && <output aria-live="polite">Loading characters...</output>}

          {error && <p role="alert">{error}</p>}

          {!isLoading && !error && characters.length === 0 && <p>No characters found.</p>}

          {!isLoading && !error && (
            <>
              <CharacterList characters={characters} searchParams={searchParams.toString()} />

              {characters.length > 0 && (
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </section>

        {selectedId && (
          <aside aria-label="Character details">
            <Outlet />
          </aside>
        )}
      </div>
    </section>
  );
}
