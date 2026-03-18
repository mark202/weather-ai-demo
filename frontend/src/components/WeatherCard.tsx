import { WeatherData } from '../types/weather';

interface WeatherCardProps {
  data: WeatherData;
}

export function WeatherCard({ data }: WeatherCardProps) {
  return (
    <div className="weather-card" data-testid="weather-card">
      <div className="weather-location" data-testid="weather-location">
        <h1>{data.location}</h1>
        <p className="weather-country">{data.country}</p>
        <p className="weather-localtime">{data.localtime}</p>
      </div>

      <div className="weather-main">
        {data.icon && (
          <img
            src={data.icon}
            alt={data.description}
            className="weather-icon"
            data-testid="weather-icon"
          />
        )}
        <div className="weather-temp" data-testid="weather-temperature">
          <span className="temp-value">{data.temperature}</span>
          <span className="temp-unit">°C</span>
        </div>
        <p className="weather-description" data-testid="weather-description">
          {data.description}
        </p>
        <p className="weather-feelslike">Feels like {data.feelslike}°C</p>
      </div>

      <div className="weather-details" data-testid="weather-details">
        <div className="detail-item" data-testid="detail-humidity">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{data.humidity}%</span>
        </div>
        <div className="detail-item" data-testid="detail-wind">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{data.windSpeed} km/h {data.windDir}</span>
        </div>
        <div className="detail-item" data-testid="detail-visibility">
          <span className="detail-label">Visibility</span>
          <span className="detail-value">{data.visibility} km</span>
        </div>
        <div className="detail-item" data-testid="detail-uv">
          <span className="detail-label">UV Index</span>
          <span className="detail-value">{data.uvIndex}</span>
        </div>
        <div className="detail-item" data-testid="detail-cloud">
          <span className="detail-label">Cloud Cover</span>
          <span className="detail-value">{data.cloudCover}%</span>
        </div>
        <div className="detail-item" data-testid="detail-pressure">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{data.pressure} hPa</span>
        </div>
      </div>
    </div>
  );
}
