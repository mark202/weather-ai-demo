export interface WeatherstackLocation {
  name: string;
  country: string;
  region: string;
  lat: string;
  lon: string;
  timezone_id: string;
  localtime: string;
  localtime_epoch: number;
  utc_offset: string;
}

export interface WeatherstackCurrent {
  observation_time: string;
  temperature: number;
  weather_code: number;
  weather_icons: string[];
  weather_descriptions: string[];
  wind_speed: number;
  wind_degree: number;
  wind_dir: string;
  pressure: number;
  precip: number;
  humidity: number;
  cloudcover: number;
  feelslike: number;
  uv_index: number;
  visibility: number;
  is_day: 'yes' | 'no';
}

export interface WeatherstackResponse {
  request?: {
    type: string;
    query: string;
    language: string;
    unit: string;
  };
  location?: WeatherstackLocation;
  current?: WeatherstackCurrent;
  error?: {
    code: number;
    type: string;
    info: string;
  };
}

export interface WeatherApiResponse {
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
