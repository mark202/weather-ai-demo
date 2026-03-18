import { useState, FormEvent } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onLocate: () => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, onLocate, isLoading }: SearchBarProps) {
  const [value, setValue] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} data-testid="search-form">
      <input
        type="text"
        className="search-input"
        placeholder="Search for a city..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={isLoading}
        data-testid="search-input"
        aria-label="City search"
      />
      <button
        type="submit"
        className="search-button"
        disabled={isLoading || value.trim() === ''}
        data-testid="search-button"
      >
        {isLoading ? (
          <span className="button-spinner" aria-hidden="true" />
        ) : (
          <span>Search</span>
        )}
      </button>
      <button
        type="button"
        className="locate-button"
        onClick={onLocate}
        disabled={isLoading}
        data-testid="locate-button"
        aria-label="Use my current location"
        title="Use my current location"
      >
        &#128205;
      </button>
    </form>
  );
}
