import { ReactNode } from 'react';
import { WeatherCondition } from '../types/weather';
import { WeatherParticles } from './WeatherParticles';

interface WeatherBackgroundProps {
  condition: WeatherCondition;
  children: ReactNode;
}

export function WeatherBackground({ condition, children }: WeatherBackgroundProps) {
  return (
    <div className={`weather-bg weather-bg--${condition}`} data-testid="weather-background">
      <WeatherParticles condition={condition} />
      <div className="weather-bg-overlay" />
      <div className="weather-content">{children}</div>
    </div>
  );
}
