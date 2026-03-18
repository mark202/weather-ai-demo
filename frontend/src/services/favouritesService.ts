const STORAGE_KEY = 'weather_favourites';

export function getFavourites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isFavourite(location: string): boolean {
  return getFavourites().includes(location);
}

export function addFavourite(location: string): string[] {
  const favs = getFavourites();
  if (!favs.includes(location)) {
    const updated = [location, ...favs];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
  return favs;
}

export function removeFavourite(location: string): string[] {
  const updated = getFavourites().filter(f => f !== location);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function toggleFavourite(location: string): string[] {
  return isFavourite(location) ? removeFavourite(location) : addFavourite(location);
}
