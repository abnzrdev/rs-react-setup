export function getWeatherIcon(code: number): string {
  const base = `${import.meta.env.BASE_URL}assets/weather/`;

  if (code === 0) return `${base}clear-day.svg`;
  if (code <= 2) return `${base}partly-cloudy-day.svg`;
  if (code === 3) return `${base}overcast.svg`;
  if (code === 45 || code === 48) return `${base}fog.svg`;
  if (code >= 95) return `${base}thunderstorms.svg`;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return `${base}snow.svg`;
  if (code >= 51 && code <= 57) return `${base}drizzle.svg`;

  return `${base}rain.svg`;
}

export function getIcon(name: string): string {
  return `${import.meta.env.BASE_URL}assets/icons/${name}.svg`;
}
