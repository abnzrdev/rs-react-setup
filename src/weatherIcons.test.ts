import { getWeatherIcon, getIcon } from './weatherIcons';

describe('Weather icons', () => {
  it.each([
    [0, 'clear-day'],
    [1, 'partly-cloudy-day'],
    [2, 'partly-cloudy-day'],
    [3, 'overcast'],
    [45, 'fog'],
    [48, 'fog'],
    [51, 'drizzle'],
    [61, 'rain'],
    [71, 'snow'],
    [85, 'snow'],
    [86, 'snow'],
    [95, 'thunderstorms'],
  ])('maps code %i to %s', (code, icon) => {
    expect(getWeatherIcon(code)).toContain(`/weather/${icon}.svg`);
  });

  it('returns an interface icon path', () => {
    expect(getIcon('search')).toContain('/icons/search.svg');
  });
});
