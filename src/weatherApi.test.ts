import { vi } from 'vitest';
import { searchWeather } from './weatherApi';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Weather API', () => {
  it('rejects unsuccessful geocoding requests', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );

    await expect(searchWeather('Almaty')).rejects.toThrow();
  });

  it('rejects unknown cities', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ results: [] }),
      }),
    );

    await expect(searchWeather('UnknownCity')).rejects.toThrow();
  });
});
