interface FavouritesBarProps {
  favourites: string[];
  onSelect: (location: string) => void;
  onRemove: (location: string) => void;
}

export function FavouritesBar({ favourites, onSelect, onRemove }: FavouritesBarProps) {
  if (favourites.length === 0) return null;

  return (
    <div className="favourites-bar" aria-label="Favourite locations">
      <span className="favourites-bar-label">Favourites</span>
      <div className="favourites-list">
        {favourites.map(loc => (
          <div key={loc} className="favourite-chip">
            <button
              className="favourite-chip-name"
              onClick={() => onSelect(loc)}
              aria-label={`Load weather for ${loc}`}
            >
              ♥ {loc}
            </button>
            <button
              className="favourite-chip-remove"
              onClick={() => onRemove(loc)}
              aria-label={`Remove ${loc} from favourites`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
