import { useState, useCallback } from 'react';
import { getFavourites, toggleFavourite, isFavourite } from '../services/favouritesService';

const STORAGE_KEY = 'weather_favourites';

export function useFavourites() {
  const [favourites, setFavourites] = useState<string[]>(() => getFavourites());

  const toggle = useCallback((location: string) => {
    const updated = toggleFavourite(location);
    setFavourites(updated);
  }, []);

  const isLiked = useCallback((location: string) => isFavourite(location), []);

  const clearAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setFavourites([]);
  }, []);

  return { favourites, toggle, isLiked, clearAll };
}
