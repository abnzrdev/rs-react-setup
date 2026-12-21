import { getCharacter, getCharacters } from './characters';
import type { CharacterResponse } from '../types/character';

describe('characters API', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the requested page and omits a blank search from the request', async () => {
    const payload: CharacterResponse = {
      info: { count: 0, pages: 1, next: null, prev: null },
      results: [],
    };
    fetchMock.mockResolvedValueOnce(Response.json(payload));
    const { signal } = new AbortController();

    await expect(getCharacters(2, '  ', signal)).resolves.toEqual(payload);
    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character?page=2', {
      signal,
    });
  });

  it('converts a list 404 into an empty page', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }));

    await expect(getCharacters(1, 'unknown')).resolves.toEqual({
      info: { count: 0, pages: 1, next: null, prev: null },
      results: [],
    });
  });

  it('reports a failed character request', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }));

    await expect(getCharacter('42')).rejects.toThrow('Unable to load this character.');
  });

  it('rejects invalid character IDs before fetching', async () => {
    await expect(getCharacter('../42')).rejects.toThrow('Invalid character ID.');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
