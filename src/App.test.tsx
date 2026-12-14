import { render, screen } from '@testing-library/react';
import { App } from './App';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });
});

import { fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';

const forecast = {
  current: {
    temperature_2m: 18,
    apparent_temperature: 16,
    relative_humidity_2m: 55,
    wind_speed_10m: 12,
    pressure_msl: 1015,
    weather_code: 2,
  },
};

const geocoding = {
  results: [
    {
      name: 'Almaty',
      country: 'Kazakhstan',
      latitude: 43.25,
      longitude: 76.95,
    },
  ],
};

function mockWeatherRequests() {
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(geocoding),
      })
      .mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(forecast),
      }),
  );
}

async function searchAlmaty() {
  fireEvent.change(screen.getByLabelText('City'), {
    target: { value: 'Almaty' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
  await screen.findByRole('button', { name: 'Save Location' });
}

describe('Weather dashboard interactions', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('displays weather after searching for a city', async () => {
    mockWeatherRequests();
    render(<App />);
    await searchAlmaty();

    expect(screen.getByText('18.0°C')).toBeInTheDocument();
    expect(screen.getByText('Kazakhstan')).toBeInTheDocument();
  });

  it('displays imperial temperatures', async () => {
    mockWeatherRequests();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Imperial/iu }));
    await searchAlmaty();

    expect(screen.getByText('64.4°F')).toBeInTheDocument();
  });
});

describe('saves and removes a location scenarios', () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('saves and removes a location', async () => {
    mockWeatherRequests();
    render(<App />);
    await searchAlmaty();

    fireEvent.click(screen.getByRole('button', { name: 'Save Location' }));

    expect(screen.getByRole('button', { name: /Remove/iu })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Remove/iu }));

    expect(screen.queryByRole('button', { name: /Remove/iu })).not.toBeInTheDocument();
  });

  it('refreshes a saved location', async () => {
    mockWeatherRequests();
    render(<App />);
    await searchAlmaty();

    fireEvent.click(screen.getByRole('button', { name: 'Save Location' }));
    fireEvent.click(screen.getByRole('button', { name: /Refresh/iu }));

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledTimes(3);
      expect(screen.getByRole('button', { name: /Refresh/iu })).toBeEnabled();
    });
  });
});

describe('rejects an empty city scenarios', () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('rejects an empty city', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('displays an API error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    render(<App />);

    fireEvent.change(screen.getByLabelText('City'), {
      target: { value: 'Almaty' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  it('recovers from an Error Boundary failure', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Test Error Boundary/iu }));

    expect(screen.getByText('Something went wrong.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Try Again/iu }));

    expect(screen.getByRole('heading', { name: 'Weather Dashboard' })).toBeInTheDocument();
  });
});
