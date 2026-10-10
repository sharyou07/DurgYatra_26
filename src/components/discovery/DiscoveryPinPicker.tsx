import React from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Coordinates } from '../../types';
import { MapPin } from 'lucide-react';

const pinPickerIcon = L.divIcon({
  className: 'custom-pin-picker',
  html: `
    <div style="
      background: #10B981;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 20px rgba(16, 185, 129, 0.6);
      border: 3px solid white;
      font-size: 18px;
      animation: pulse 1.5s infinite;
    ">
      📍
    </div>
  `,
  iconSize: [38, 38],
  iconAnchor: [19, 19]
});

interface DiscoveryPinPickerProps {
  initialCenter: Coordinates;
  value: Coordinates;
  onChange: (coords: Coordinates) => void;
  height?: string;
}

const LocationMarker: React.FC<{
  position: Coordinates;
  onChange: (coords: Coordinates) => void;
}> = ({ position, onChange }) => {
  useMapEvents({
    click(e) {
      onChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    }
  });

  return (
    <Marker
      position={[position.lat, position.lng]}
      icon={pinPickerIcon}
      draggable={true}
      eventHandlers={{
        dragend(e) {
          const marker = e.target;
          const pos = marker.getLatLng();
          onChange({ lat: pos.lat, lng: pos.lng });
        }
      }}
    />
  );
};

export const DiscoveryPinPicker: React.FC<DiscoveryPinPickerProps> = ({
  initialCenter,
  value,
  onChange,
  height = '280px'
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-200 font-display flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>Click Map to Drop Discovery Pin</span>
        </label>
        <span className="text-xs text-slate-400 font-mono">
          {value.lat.toFixed(5)}° N, {value.lng.toFixed(5)}° E
        </span>
      </div>

      <div
        style={{ height }}
        className="relative w-full rounded-2xl overflow-hidden border border-slate-700 shadow-inner"
      >
        <MapContainer
          center={[initialCenter.lat, initialCenter.lng]}
          zoom={14}
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          <LocationMarker position={value} onChange={onChange} />
        </MapContainer>

        <div className="absolute top-2 left-2 z-[1000] px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[11px] font-semibold text-emerald-400 border border-slate-800 pointer-events-none">
          Drag pin or tap anywhere to place
        </div>
      </div>
    </div>
  );
};
