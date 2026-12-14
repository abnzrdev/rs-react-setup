import { addLocation, removeLocation, updateLocation } from './savedLocations';
import type { SavedLocation } from './savedLocations';

const location: SavedLocation = {
  id: 'almaty',
  name: 'Almaty',
  latitude: 43.25,
  longitude: 76.95,
  units: 'metric',
  status: 'success',
};

describe('Saved locations', () => {
  it('adds a location', () => {
    expect(addLocation([], location)).toEqual([location]);
  });

  it('prevents duplicate locations', () => {
    expect(addLocation([location], location)).toEqual([location]);
  });

  it('removes a location', () => {
    expect(removeLocation([location], location.id)).toEqual([]);
  });

  it('updates a location', () => {
    expect(
      updateLocation([location], location.id, {
        status: 'loading',
      }),
    ).toEqual([{ ...location, status: 'loading' }]);
  });

  it('does not mutate the original location', () => {
    updateLocation([location], location.id, { status: 'error' });
    expect(location.status).toBe('success');
  });
});
