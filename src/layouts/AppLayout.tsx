import { Link, Outlet } from 'react-router';

export function AppLayout() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <Link to="/characters">Characters</Link>
          {' | '}
          <Link to="/about">About</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
