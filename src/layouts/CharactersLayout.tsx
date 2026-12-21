import { Link, Outlet, useSearchParams } from 'react-router';

export function CharactersLayout() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';

  return (
    <section>
      <h1>Character Catalog</h1>
      <p>Page: {page}</p>
      <div className="character-layout">
        <section aria-label="Character list">
          <h2>Characters</h2>
          <p>Character list will be implemented in the next feature.</p>
        </section>
        <aside aria-label="Character details">
          <Outlet />
        </aside>
      </div>
      <Link to="/characters">Close details</Link>
    </section>
  );
}
