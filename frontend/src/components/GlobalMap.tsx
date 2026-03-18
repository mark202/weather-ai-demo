import { useCallback } from 'react';
import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Reuse the same icon fix as MapCard
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface ClickHandlerProps {
  onLocationClick: (lat: number, lon: number) => void;
}

function ClickHandler({ onLocationClick }: ClickHandlerProps) {
  useMapEvents({
    click(e) {
      onLocationClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

interface GlobalMapProps {
  onLocationClick: (lat: number, lon: number) => void;
  isLoading: boolean;
}

export function GlobalMap({ onLocationClick, isLoading }: GlobalMapProps) {
  const handleClick = useCallback((lat: number, lon: number) => {
    if (!isLoading) onLocationClick(lat, lon);
  }, [onLocationClick, isLoading]);

  return (
    <div className="global-map-wrapper">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        scrollWheelZoom={true}
        className="global-map-container"
        minZoom={2}
        maxBoundsViscosity={1.0}
        maxBounds={[[-90, -180], [90, 180]]}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler onLocationClick={handleClick} />
      </MapContainer>
      <div className="global-map-hint" aria-live="polite">
        {isLoading ? 'Fetching weather…' : 'Click anywhere on the map to get the weather'}
      </div>
    </div>
  );
}
