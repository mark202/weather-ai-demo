import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { WeatherCard } from './WeatherCard';
import { WeatherData } from '../types/weather';

const mockWeatherData: WeatherData = {
  location: 'London',
  country: 'United Kingdom',
  localtime: '2026-03-18 12:00',
  lat: 51.5074,
  lon: -0.1278,
  temperature: 12,
  feelslike: 9,
  description: 'Partly Cloudy',
  icon: 'https://example.com/icon.png',
  humidity: 72,
  windSpeed: 15,
  windDir: 'W',
  visibility: 10,
  uvIndex: 3,
  cloudCover: 50,
  pressure: 1012,
  isDay: true,
};

describe('WeatherCard', () => {
  it('renders location name and country', () => {
    render(<WeatherCard data={mockWeatherData} />);
    expect(screen.getByTestId('weather-location')).toHaveTextContent('London');
    expect(screen.getByTestId('weather-location')).toHaveTextContent('United Kingdom');
  });

  it('renders temperature', () => {
    render(<WeatherCard data={mockWeatherData} />);
    expect(screen.getByTestId('weather-temperature')).toHaveTextContent('12');
  });

  it('renders weather description', () => {
    render(<WeatherCard data={mockWeatherData} />);
    expect(screen.getByTestId('weather-description')).toHaveTextContent('Partly Cloudy');
  });

  it('renders all detail fields', () => {
    render(<WeatherCard data={mockWeatherData} />);
    expect(screen.getByTestId('detail-humidity')).toHaveTextContent('72%');
    expect(screen.getByTestId('detail-wind')).toHaveTextContent('15 km/h W');
    expect(screen.getByTestId('detail-visibility')).toHaveTextContent('10 km');
    expect(screen.getByTestId('detail-uv')).toHaveTextContent('3');
    expect(screen.getByTestId('detail-cloud')).toHaveTextContent('50%');
    expect(screen.getByTestId('detail-pressure')).toHaveTextContent('1012 hPa');
  });

  it('renders weather icon with alt text', () => {
    render(<WeatherCard data={mockWeatherData} />);
    const icon = screen.getByTestId('weather-icon');
    expect(icon).toHaveAttribute('src', 'https://example.com/icon.png');
    expect(icon).toHaveAttribute('alt', 'Partly Cloudy');
  });
});
