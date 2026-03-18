export interface WeatherData {
  location: string;
  country: string;
  localtime: string;
  lat: number;
  lon: number;
  temperature: number;
  feelslike: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  windDir: string;
  visibility: number;
  uvIndex: number;
  cloudCover: number;
  pressure: number;
  isDay: boolean;
}

export type WeatherCondition =
  | 'sunny'
  | 'cloudy'
  | 'rainy'
  | 'snowy'
  | 'foggy'
  | 'night'
  | 'default';

export function getWeatherCondition(description: string, isDay: boolean): WeatherCondition {
  if (!isDay) return 'night';
  const desc = description.toLowerCase();
  if (desc.includes('sun') || desc.includes('clear')) return 'sunny';
  if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('shower')) return 'rainy';
  if (desc.includes('snow') || desc.includes('sleet') || desc.includes('blizzard')) return 'snowy';
  if (desc.includes('fog') || desc.includes('mist') || desc.includes('haze')) return 'foggy';
  if (desc.includes('cloud') || desc.includes('overcast')) return 'cloudy';
  return 'default';
}
