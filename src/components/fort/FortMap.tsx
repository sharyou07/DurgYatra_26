import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Fort, Route, Discovery } from '../../types';

// Fix default Leaflet icon paths in Vite
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

// Helper component to center map smoothly
const MapUpdater: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
};

// Create custom SVG markers
const createCustomIcon = (color: string, label: string, emoji: string) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(0,0,0,0.5);
        border: 2px solid white;
        font-size: 14px;
      " title="${label}">
        ${emoji}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18]
  });
};

const fortSummitIcon = createCustomIcon('#ea580c', 'Fort Summit', '🚩');
const baseIcon = createCustomIcon('#78716c', 'Base Village', '🏡');
const waterfallIcon = createCustomIcon('#0284c7', 'Waterfall', '💧');
const viewpointIcon = createCustomIcon('#d97706', 'Viewpoint', '👁️');
const dangerIcon = createCustomIcon('#dc2626', 'Hazard Zone', '⚠️');
const waterSourceIcon = createCustomIcon('#0ea5e9', 'Water Cistern', '💦');

interface FortMapProps {
  fort: Fort;
  activeRoute?: Route;
  discoveries?: Discovery[];
  height?: string;
  className?: string;
  zoom?: number;
}

export const FortMap: React.FC<FortMapProps> = ({
  fort,
  activeRoute,
  discoveries = [],
  height = '420px',
  className = '',
  zoom = 14
}) => {
  const center: [number, number] = [fort.coordinates.lat, fort.coordinates.lng];

  return (
    <div
      style={{ height }}
      className={`relative w-full rounded-2xl overflow-hidden border border-stone-800 shadow-xl ${className}`}
    >
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <MapUpdater center={center} zoom={zoom} />

        {/* Voyager Topographic Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CartoDB</a>, OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {/* Fort Summit Central Marker */}
        <Marker position={center} icon={fortSummitIcon}>
          <Popup>
            <div className="p-3 text-left">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500">
                Fort Summit
              </span>
              <h4 className="text-base font-bold text-stone-100 mt-0.5">{fort.name}</h4>
              <p className="text-xs text-stone-400">Altitude: {fort.altitudeM} m MSL</p>
              <p className="text-xs text-stone-400 mt-1">{fort.baseVillage}</p>
            </div>
          </Popup>
        </Marker>

        {/* Active Route Polyline & Waypoints */}
        {activeRoute && (
          <>
            <Polyline
              positions={activeRoute.pathCoordinates}
              pathOptions={{
                color: '#ea580c',
                weight: 5,
                opacity: 0.85,
                dashArray: '8, 8',
                lineCap: 'round',
                lineJoin: 'round'
              }}
            />

            {activeRoute.waypoints.map((wp) => {
              let icon = baseIcon;
              if (wp.type === 'WATERFALL') icon = waterfallIcon;
              if (wp.type === 'VIEWPOINT') icon = viewpointIcon;
              if (wp.type === 'DANGER_ZONE') icon = dangerIcon;
              if (wp.type === 'WATER_SOURCE') icon = waterSourceIcon;
              if (wp.type === 'SUMMIT') icon = fortSummitIcon;

              return (
                <Marker
                  key={wp.id}
                  position={[wp.coordinates.lat, wp.coordinates.lng]}
                  icon={icon}
                >
                  <Popup>
                    <div className="p-3 text-left">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500">
                        {wp.type}
                      </span>
                      <h4 className="text-sm font-bold text-stone-100 mt-0.5">{wp.name}</h4>
                      <p className="text-xs text-stone-300">Elevation: {wp.elevationM} m MSL</p>
                      {wp.description && (
                        <p className="text-xs text-stone-400 mt-1">{wp.description}</p>
                      )}
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </>
        )}

        {/* Public Community Discoveries on Map */}
        {discoveries.map((disc) => {
          let icon = waterfallIcon;
          if (disc.type === 'VIEWPOINT') icon = viewpointIcon;
          if (disc.type === 'DANGER_ZONE') icon = dangerIcon;
          if (disc.type === 'WATER_SOURCE') icon = waterSourceIcon;

          return (
            <Marker
              key={disc.id}
              position={[disc.coordinates.lat, disc.coordinates.lng]}
              icon={icon}
            >
              <Popup>
                <div className="p-3 text-left max-w-xs">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
                      Field Discovery
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-stone-100">{disc.title}</h4>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed">{disc.description}</p>
                  <div className="mt-2 text-[10px] text-stone-400 border-t border-stone-800 pt-1.5">
                    Found by @{disc.submittedBy.username}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Map Legend Overlay */}
      <div className="absolute bottom-3 left-3 z-[1000] glass-panel bg-stone-950/90 rounded-xl p-2.5 text-[11px] font-semibold text-stone-300 space-y-1.5 shadow-xl border border-stone-800">
        <div className="flex items-center gap-2">
          <span>🚩 Summit</span>
          <span>🏡 Base</span>
          <span>💧 Waterfall</span>
        </div>
        <div className="flex items-center gap-2">
          <span>👁️ Viewpoint</span>
          <span>💦 Cistern</span>
          <span>⚠️ Hazard</span>
        </div>
      </div>
    </div>
  );
};
