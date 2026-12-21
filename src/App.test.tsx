import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router';
import { App } from './App';
import { renderWithRouter } from './test-utils';
import type { Character, CharacterResponse } from './types/character';

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  image: '/rick.png',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel', url: '' },
};
const morty: Character = { ...rick, id: 2, name: 'Morty Smith' };

function characterPage(character: Character) {
  return Response.json({
    info: { count: 2, pages: 2, next: null, prev: null },
    results: [character],
  } satisfies CharacterResponse);
}

function CurrentRoute() {
  const { pathname, search } = useLocation();
  return <output aria-label="Current route">{pathname + search}</output>;
}

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockImplementation((input) => {
    const url = new URL(String(input));
    if (url.pathname.endsWith('/1')) return Promise.resolve(Response.json(rick));
    return Promise.resolve(characterPage(url.searchParams.get('page') === '2' ? morty : rick));
  });
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderApp(path: string) {
  const user = userEvent.setup();
  renderWithRouter(
    <>
      <App />
      <CurrentRoute />
    </>,
    path,
  );
  return { user, route: screen.getByLabelText('Current route') };
}

it('redirects to the catalog and synchronizes pagination with the route', async () => {
  const { user, route } = renderApp('/');
  expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  expect(await screen.findByRole('link', { name: rick.name })).toBeVisible();
  expect(route).toHaveTextContent('/characters?page=1');

  const pagination = within(screen.getByRole('navigation', { name: 'Pagination' }));
  expect(pagination.getByRole('button', { name: 'Previous' })).toBeDisabled();
  expect(pagination.getByRole('button', { name: '1' })).toHaveAttribute('aria-current', 'page');
  await user.click(pagination.getByRole('button', { name: 'Next' }));

  expect(await screen.findByRole('link', { name: morty.name })).toBeVisible();
  expect(route).toHaveTextContent('/characters?page=2');
  const lastPage = within(screen.getByRole('navigation', { name: 'Pagination' }));
  expect(lastPage.getByRole('button', { name: 'Next' })).toBeDisabled();
  expect(lastPage.getByRole('button', { name: '2' })).toBeDisabled();
  await user.click(lastPage.getByRole('button', { name: 'Previous' }));
  expect(await screen.findByRole('link', { name: rick.name })).toBeVisible();
  expect(route).toHaveTextContent('/characters?page=1');

  await user.click(screen.getByRole('button', { name: '2' }));
  expect(await screen.findByRole('link', { name: morty.name })).toBeVisible();
  expect(route).toHaveTextContent('/characters?page=2');
});

it.each(['button', 'Enter'])(
  'trims search submitted through %s and resets pagination',
  async (method) => {
    const { user, route } = renderApp('/characters?page=2');
    expect(await screen.findByRole('link', { name: morty.name })).toBeVisible();
    const search = screen.getByRole('searchbox', { name: 'Search characters' });
    await user.type(search, '  Rick Sanchez  ');

    if (method === 'button') {
      await user.click(screen.getByRole('button', { name: 'Search' }));
    } else {
      await user.keyboard('{Enter}');
    }

    expect(await screen.findByRole('link', { name: rick.name })).toBeVisible();
    expect(route).toHaveTextContent('/characters?page=1&search=Rick+Sanchez');
    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringContaining('?page=1&name=Rick+Sanchez'),
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );

    await user.clear(screen.getByRole('searchbox', { name: 'Search characters' }));
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByRole('link', { name: rick.name })).toBeVisible();
    expect(route.textContent).toBe('/characters?page=1');
  },
);

it('opens nested details, shows loading, and preserves the query when closed', async () => {
  const { user, route } = renderApp('/characters?page=1&search=rick');
  const link = await screen.findByRole('link', { name: rick.name });
  let resolveDetail!: (response: Response) => void;
  fetchMock.mockReturnValueOnce(
    new Promise((resolve) => {
      resolveDetail = resolve;
    }),
  );

  await user.click(link);

  expect(route).toHaveTextContent('/characters/1?page=1&search=rick');
  expect(link).toBeVisible();
  const panel = within(screen.getByRole('complementary', { name: 'Character details' }));
  expect(panel.getByText('Loading character details...')).toBeVisible();
  resolveDetail(Response.json(rick));
  expect(await panel.findByRole('heading', { name: rick.name })).toBeVisible();
  expect(panel.getByText('Origin: Earth')).toBeVisible();

  await user.click(panel.getByRole('button', { name: 'Close character details' }));
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  expect(route).toHaveTextContent('/characters?page=1&search=rick');
});

it('cancels the pending list request when search changes', async () => {
  fetchMock.mockImplementationOnce(
    (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(Object.assign(new Error('Aborted'), { name: 'AbortError' }));
        });
      }),
  );
  const { user } = renderApp('/characters?page=1');
  expect(screen.getByText('Loading characters...')).toBeVisible();
  const signal = fetchMock.mock.calls[0]?.[1]?.signal;
  expect(signal?.aborted).toBe(false);

  await user.type(screen.getByRole('searchbox', { name: 'Search characters' }), 'rick{Enter}');

  expect(signal?.aborted).toBe(true);
  expect(await screen.findByRole('link', { name: rick.name })).toBeVisible();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('shows an empty state for a search with no matches', async () => {
  fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }));
  renderApp('/characters?page=1&search=unknown');
  expect(await screen.findByText('No characters found.')).toBeVisible();
  expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
});

it('shows a list error when the API is unavailable', async () => {
  fetchMock.mockResolvedValueOnce(new Response(null, { status: 500 }));
  renderApp('/characters?page=1');
  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load characters.');
});

it('shows a detail error for an invalid ID on direct navigation', async () => {
  renderApp('/characters/invalid?page=1');
  const panel = within(screen.getByRole('complementary', { name: 'Character details' }));
  expect(await panel.findByRole('alert')).toHaveTextContent('Invalid character ID.');
  expect(await screen.findByRole('link', { name: rick.name })).toBeVisible();
});

it('renders the 404 return link for an unknown route', async () => {
  const { user, route } = renderApp('/unknown-route');
  expect(screen.getByRole('heading', { name: '404 - Page Not Found' })).toBeVisible();
  await user.click(screen.getByRole('link', { name: 'Return to characters' }));
  expect(await screen.findByRole('link', { name: rick.name })).toBeVisible();
  expect(route).toHaveTextContent('/characters?page=1');
});
