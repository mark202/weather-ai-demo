import { useState, useRef } from 'react';
import { WeatherBackground } from './components/WeatherBackground';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { MapCard } from './components/MapCard';
import { HelpModal } from './components/HelpModal';
import { AuthModal } from './components/AuthModal';
import { FavouritesBar } from './components/FavouritesBar';
import { GlobalMap } from './components/GlobalMap';
import { fetchWeatherByLocation, fetchWeatherByCoords, WeatherNotFoundError } from './services/weatherService';
import { WeatherData, WeatherCondition, getWeatherCondition } from './types/weather';
import { useAuth } from './hooks/useAuth';
import { useFavourites } from './hooks/useFavourites';

export function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [lastQuery, setLastQuery] = useState('');
  const [condition, setCondition] = useState<WeatherCondition>('default');
  const [showHelp, setShowHelp] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const { authenticated, mobile, login, logout } = useAuth();
  const { favourites, toggle, isLiked, clearAll: clearFavourites } = useFavourites();

  // Pending favourite to add after authentication succeeds
  const pendingFavourite = useRef<string | null>(null);

  async function loadWeather(fetcher: () => Promise<WeatherData>, label: string) {
    setIsLoading(true);
    setError(null);
    setNotFound(false);
    setLastQuery(label);
    try {
      const data = await fetcher();
      setWeatherData(data);
      setCondition(getWeatherCondition(data.description, data.isDay));
    } catch (err) {
      setWeatherData(null);
      setCondition('default');
      if (err instanceof WeatherNotFoundError) {
        setNotFound(true);
      } else {
        setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  }

  function handleSearch(query: string) {
    loadWeather(() => fetchWeatherByLocation(query), query);
  }

  function handleLocate() {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setNotFound(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        loadWeather(
          () => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
          'your location'
        );
      },
      () => {
        setIsLoading(false);
        setError('Unable to retrieve your location. Please allow location access and try again.');
      }
    );
  }

  function handleFavouriteToggle() {
    if (!weatherData) return;
    const location = weatherData.location;
    if (!authenticated) {
      pendingFavourite.current = location;
      setShowAuth(true);
    } else {
      toggle(location);
    }
  }

  function handleAuthSuccess(mobileNumber: string) {
    login(mobileNumber);
    setShowAuth(false);
    if (pendingFavourite.current) {
      toggle(pendingFavourite.current);
      pendingFavourite.current = null;
    }
  }

  function handleAuthClose() {
    setShowAuth(false);
    pendingFavourite.current = null;
  }

  function handleFavouriteSelect(location: string) {
    handleSearch(location);
  }

  function handleFavouriteRemove(location: string) {
    toggle(location);
  }

  return (
    <WeatherBackground condition={condition}>
      <header className="app-header">
        <div className="app-title-row">
          <h2 className="app-title">Weather Dashboard</h2>
          <div className="app-header-actions">
            {authenticated ? (
              <div className="auth-status">
                <span className="auth-status-mobile">{mobile}</span>
                <button className="auth-logout-button" onClick={() => { logout(); clearFavourites(); }} aria-label="Sign out">
                  Sign out
                </button>
              </div>
            ) : (
              <button
                className="auth-signin-button"
                onClick={() => { pendingFavourite.current = null; setShowAuth(true); }}
                aria-label="Sign in"
              >
                Sign in
              </button>
            )}
            <a
              className="docs-button"
              href="/docs.html"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Documentation"
            >
              Docs
            </a>
            <button
              className="help-button"
              onClick={() => setShowHelp(true)}
              aria-label="Help / About"
              data-testid="help-button"
            >
              ?
            </button>
          </div>
        </div>
        <SearchBar onSearch={handleSearch} onLocate={handleLocate} isLoading={isLoading} />
        <FavouritesBar
          favourites={favourites}
          onSelect={handleFavouriteSelect}
          onRemove={handleFavouriteRemove}
        />
      </header>

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
      {showAuth && <AuthModal onSuccess={handleAuthSuccess} onClose={handleAuthClose} />}

      <main className="app-main">
        {isLoading && (
          <div className="loading-container" data-testid="loading-spinner">
            <div className="spinner" aria-label="Loading weather data" />
            <p>Fetching weather...</p>
          </div>
        )}

        {!isLoading && notFound && (
          <div className="not-found-container" data-testid="not-found-message" role="alert">
            <p className="not-found-icon">&#127759;</p>
            <p className="not-found-title">Location not found</p>
            <p className="not-found-body">
              We couldn&apos;t find weather data for <strong>&ldquo;{lastQuery}&rdquo;</strong>.
            </p>
            <p className="not-found-hint">Try checking the spelling, or search for a nearby city.</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="error-container" data-testid="error-message" role="alert">
            <p className="error-icon">&#9888;</p>
            <p className="error-text">{error}</p>
          </div>
        )}

        {!isLoading && !error && !notFound && weatherData && (
          <div className="weather-map-layout">
            <WeatherCard
              data={weatherData}
              isFavourite={isLiked(weatherData.location)}
              onFavouriteToggle={handleFavouriteToggle}
            />
            <MapCard
              lat={weatherData.lat}
              lon={weatherData.lon}
              location={weatherData.location}
              country={weatherData.country}
              temperature={weatherData.temperature}
              description={weatherData.description}
              onLocationClick={(lat, lon) =>
                loadWeather(() => fetchWeatherByCoords(lat, lon), 'selected location')
              }
            />
          </div>
        )}

        {!isLoading && !error && !notFound && !weatherData && (
          <GlobalMap
            onLocationClick={(lat, lon) =>
              loadWeather(() => fetchWeatherByCoords(lat, lon), 'selected location')
            }
            isLoading={isLoading}
          />
        )}
      </main>
    </WeatherBackground>
  );
}
