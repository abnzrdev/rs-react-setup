import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { addLocation, removeLocation, updateLocation } from '../savedLocations';
import type { SavedLocation } from '../savedLocations';
import type { Weather, Units } from '../weatherApi';

export function useSavedLocations() {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'weather-saved-locations',
    [],
  );

  function save(weather: Weather, unit: Units) {
    const location: SavedLocation = {
      id: `${weather.latitude}-${weather.longitude}-${unit}`,
      name: weather.city,
      latitude: weather.latitude,
      longitude: weather.longitude,
      units: unit,
      weather: {
        tempC: weather.temperature,
        code: weather.code,
        fetchedAt: weather.fetchedAt,
      },
      status: 'success',
    };

    setSavedLocations((previous) => addLocation(previous, location));
  }

  function remove(id: string) {
    setSavedLocations((previous) => removeLocation(previous, id));
  }

  const update = useCallback(
    (id: string, changes: Partial<SavedLocation>) => {
      setSavedLocations((previous) => updateLocation(previous, id, changes));
    },
    [setSavedLocations],
  );

  return { savedLocations, save, remove, update };
}
