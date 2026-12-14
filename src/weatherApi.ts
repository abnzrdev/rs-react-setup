export type Units = 'metric' | 'imperial';

export type Weather = {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  temperature: number;
  description: string;
  icon: string;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  code: number;
  fetchedAt: number;
};

type Location = {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
};

type GeocodingResponse = {
  results?: Location[];
};

type ForecastResponse = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    pressure_msl: number;
    weather_code: number;
  };
};

function getCondition(code: number) {
  if (code === 0) return { description: 'Clear sky', icon: '☀️' };

  if (code <= 2) return { description: 'Partly cloudy', icon: '🌤️' };

  if (code === 3) return { description: 'Cloudy', icon: '☁️' };

  if (code === 45 || code === 48) return { description: 'Foggy', icon: '🌫️' };

  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { description: 'Snow', icon: '❄️' };

  if (code >= 95) return { description: 'Thunderstorm', icon: '⛈️' };

  return { description: 'Rain', icon: '🌧️' };
}

export async function fetchWeather(location: Location, signal?: AbortSignal): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'wind_speed_10m',
      'pressure_msl',
      'weather_code',
    ].join(','),
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });

  if (!response.ok) {
    throw new Error('Unable to fetch weather information.');
  }

  const data: ForecastResponse = await response.json();
  const current = data.current;

  return {
    city: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    pressure: current.pressure_msl,
    code: current.weather_code,
    fetchedAt: Date.now(),
    ...getCondition(current.weather_code),
  };
}

export async function searchWeather(city: string, signal?: AbortSignal): Promise<Weather> {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
    { signal },
  );

  if (!response.ok) {
    throw new Error('Unable to search for the city.');
  }

  const data: GeocodingResponse = await response.json();
  const location = data.results?.[0];

  if (!location) {
    throw new Error('City not found. Please try another name.');
  }

  return fetchWeather(location, signal);
}
