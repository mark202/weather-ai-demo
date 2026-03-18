import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet's default marker icon paths when bundled with Vite
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapRecenterProps {
  lat: number;
  lon: number;
}

function MapRecenter({ lat, lon }: MapRecenterProps) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon], 11);
  }, [lat, lon, map]);
  return null;
}

interface MapClickHandlerProps {
  onLocationClick: (lat: number, lon: number) => void;
}

function MapClickHandler({ onLocationClick }: MapClickHandlerProps) {
  useMapEvents({
    click(e) {
      onLocationClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

interface MapCardProps {
  lat: number;
  lon: number;
  location: string;
  country: string;
  temperature: number;
  description: string;
  onLocationClick: (lat: number, lon: number) => void;
}

export function MapCard({ lat, lon, location, country, temperature, description, onLocationClick }: MapCardProps) {
  return (
    <div className="map-card" data-testid="map-card">
      <MapContainer
        center={[lat, lon]}
        zoom={11}
        scrollWheelZoom={true}
        className="map-container map-container--clickable"
        data-testid="map-container"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapRecenter lat={lat} lon={lon} />
        <MapClickHandler onLocationClick={onLocationClick} />
        <Marker position={[lat, lon]}>
          <Popup>
            <div className="map-popup">
              <strong className="map-popup-location">{location}, {country}</strong>
              <span className="map-popup-temp">{temperature}°C</span>
              <span className="map-popup-desc">{description}</span>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
      <div className="map-card-hint">Click anywhere on the map to explore a new location</div>
    </div>
  );
}
