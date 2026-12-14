import type { Units } from './weatherApi';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  };
  status: Status;
  error?: string;
}

export function addLocation(locations: SavedLocation[], location: SavedLocation): SavedLocation[] {
  if (locations.some((item) => item.id === location.id)) {
    return locations;
  }

  return [...locations, location];
}

export function removeLocation(locations: SavedLocation[], id: string): SavedLocation[] {
  return locations.filter((item) => item.id !== id);
}

export function updateLocation(
  locations: SavedLocation[],
  id: string,
  changes: Partial<SavedLocation>,
): SavedLocation[] {
  return locations.map((location) => (location.id === id ? { ...location, ...changes } : location));
}
