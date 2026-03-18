import { WeatherData } from '../types/weather';

export class WeatherNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'WeatherNotFoundError';
  }
}

async function fetchWeather(query: string): Promise<WeatherData> {
  const response = await fetch(`/api/weather?query=${encodeURIComponent(query)}`);
  const data = await response.json() as WeatherData & { error?: string; notFound?: boolean };

  if (!response.ok) {
    if (data.notFound) throw new WeatherNotFoundError(data.error ?? 'Location not found.');
    throw new Error(data.error ?? 'Failed to fetch weather data');
  }

  return data;
}

export async function fetchWeatherByLocation(location: string): Promise<WeatherData> {
  return fetchWeather(location);
}

export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  return fetchWeather(`${lat},${lon}`);
}
