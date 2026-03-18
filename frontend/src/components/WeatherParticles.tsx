import { useMemo } from 'react';
import { WeatherCondition } from '../types/weather';

// Stable pseudo-random values from a seed so particles don't shift on re-render
function s(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function RainDrops() {
  const drops = useMemo(() =>
    Array.from({ length: 35 }, (_, i) => ({
      left: `${s(i * 3) * 100}%`,
      delay: `${s(i * 3 + 1) * 2}s`,
      duration: `${0.45 + s(i * 3 + 2) * 0.55}s`,
      opacity: 0.5 + s(i * 7) * 0.4,
      height: `${12 + s(i * 5) * 16}px`,
    })), []
  );
  return (
    <div className="particles" aria-hidden="true">
      {drops.map((d, i) => (
        <span key={i} className="raindrop" style={{
          left: d.left,
          animationDelay: d.delay,
          animationDuration: d.duration,
          opacity: d.opacity,
          height: d.height,
        }} />
      ))}
    </div>
  );
}

function CloudDrift() {
  const clouds = useMemo(() => [
    { top: '6%',  width: 320, height: 100, duration: '32s', delay: '0s',    opacity: 0.16 },
    { top: '22%', width: 240, height: 75,  duration: '44s', delay: '-14s',  opacity: 0.11 },
    { top: '40%', width: 400, height: 120, duration: '56s', delay: '-28s',  opacity: 0.09 },
    { top: '62%', width: 200, height: 60,  duration: '38s', delay: '-8s',   opacity: 0.08 },
    { top: '78%', width: 280, height: 85,  duration: '48s', delay: '-20s',  opacity: 0.07 },
  ], []);
  return (
    <div className="particles" aria-hidden="true">
      {clouds.map((c, i) => (
        <div key={i} className="cloud-puff" style={{
          top: c.top,
          width: c.width,
          height: c.height,
          animationDuration: c.duration,
          animationDelay: c.delay,
          opacity: c.opacity,
        }} />
      ))}
    </div>
  );
}

function SunnyScene() {
  const birds = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      top: `${8 + s(i * 4) * 40}%`,
      delay: `${s(i * 4 + 1) * 15}s`,
      duration: `${12 + s(i * 4 + 2) * 12}s`,
      scale: 0.55 + s(i * 4 + 3) * 0.9,
    })), []
  );
  return (
    <div className="particles" aria-hidden="true">
      <div className="sun-orb" />
      <div className="sun-rays" />
      {birds.map((b, i) => (
        <div key={i} className="bird" style={{
          top: b.top,
          animationDelay: b.delay,
          animationDuration: b.duration,
          transform: `scale(${b.scale})`,
        }} />
      ))}
    </div>
  );
}

function Snowflakes() {
  const flakes = useMemo(() =>
    Array.from({ length: 28 }, (_, i) => ({
      left: `${s(i * 3) * 100}%`,
      delay: `${s(i * 3 + 1) * 7}s`,
      duration: `${6 + s(i * 3 + 2) * 7}s`,
      size: `${10 + s(i * 7) * 14}px`,
      opacity: 0.45 + s(i * 5) * 0.4,
    })), []
  );
  return (
    <div className="particles" aria-hidden="true">
      {flakes.map((f, i) => (
        <span key={i} className="snowflake" style={{
          left: f.left,
          animationDelay: f.delay,
          animationDuration: f.duration,
          fontSize: f.size,
          opacity: f.opacity,
        }}>❄</span>
      ))}
    </div>
  );
}

function FogBands() {
  const bands = useMemo(() => [
    { top: '12%', duration: '14s', delay: '0s',   scaleX: 1.05 },
    { top: '32%', duration: '19s', delay: '-6s',  scaleX: 0.97 },
    { top: '54%', duration: '16s', delay: '-10s', scaleX: 1.03 },
    { top: '74%', duration: '22s', delay: '-4s',  scaleX: 0.95 },
  ], []);
  return (
    <div className="particles" aria-hidden="true">
      {bands.map((b, i) => (
        <div key={i} className="fog-band" style={{
          top: b.top,
          animationDuration: b.duration,
          animationDelay: b.delay,
        }} />
      ))}
    </div>
  );
}

function NightStars() {
  const stars = useMemo(() =>
    Array.from({ length: 70 }, (_, i) => ({
      left: `${s(i * 3) * 100}%`,
      top: `${s(i * 3 + 1) * 85}%`,
      delay: `${s(i * 3 + 2) * 5}s`,
      duration: `${2 + s(i * 7) * 3.5}s`,
      size: `${1 + s(i * 5) * 2.5}px`,
    })), []
  );
  return (
    <div className="particles" aria-hidden="true">
      <div className="moon" />
      {stars.map((s, i) => (
        <span key={i} className="star" style={{
          left: s.left,
          top: s.top,
          animationDelay: s.delay,
          animationDuration: s.duration,
          width: s.size,
          height: s.size,
        }} />
      ))}
    </div>
  );
}

function LightningStrikes() {
  const strikes = useMemo(() => [
    { left: '18%', duration: '6s',  boltDelay: '0s',    skyDelay: '-0.15s' },
    { left: '62%', duration: '9s',  boltDelay: '-3.2s', skyDelay: '-3.35s' },
    { left: '82%', duration: '13s', boltDelay: '-7.5s', skyDelay: '-7.65s' },
  ], []);
  return (
    <div className="particles" aria-hidden="true">
      {strikes.map((b, i) => (
        <div key={`sky-${i}`} className="lightning-sky" style={{
          animationDuration: b.duration,
          animationDelay: b.skyDelay,
        }} />
      ))}
      {strikes.map((b, i) => (
        <div key={`bolt-${i}`} className="lightning-bolt" style={{
          left: b.left,
          animationDuration: b.duration,
          animationDelay: b.boltDelay,
        }} />
      ))}
    </div>
  );
}

export function WeatherParticles({ condition }: { condition: WeatherCondition }) {
  if (condition === 'rainy')  return <><RainDrops /><LightningStrikes /></>;
  if (condition === 'cloudy') return <CloudDrift />;
  if (condition === 'sunny')  return <SunnyScene />;
  if (condition === 'snowy')  return <Snowflakes />;
  if (condition === 'foggy')  return <FogBands />;
  if (condition === 'night')  return <NightStars />;
  return null;
}
