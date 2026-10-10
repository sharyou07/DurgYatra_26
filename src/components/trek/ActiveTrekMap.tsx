import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ActiveTrekSession, Route } from '../../types';

const userLocationIcon = L.divIcon({
  className: 'custom-active-user-marker',
  html: `
    <div style="position: relative; width: 24px; height: 24px;">
      <div style="
        position: absolute;
        inset: -6px;
        border-radius: 50%;
        background: rgba(234, 88, 12, 0.4);
        animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
      "></div>
      <div style="
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #EA580C;
        border: 3px solid white;
        box-shadow: 0 0 15px rgba(234, 88, 12, 0.9);
      "></div>
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

const MapAutoCenter: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.panTo(center, { animate: true, duration: 1 });
  }, [center, map]);
  return null;
};

interface ActiveTrekMapProps {
  session: ActiveTrekSession;
  route?: Route | null;
}

export const ActiveTrekMap: React.FC<ActiveTrekMapProps> = ({ session, route }) => {
  const latestBreadcrumb =
    session.breadcrumbs[session.breadcrumbs.length - 1] || {
      lat: 18.2475,
      lng: 73.6815
    };

  const currentCenter: [number, number] = [latestBreadcrumb.lat, latestBreadcrumb.lng];
  const breadcrumbPath: [number, number][] = session.breadcrumbs.map((b) => [b.lat, b.lng]);

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={currentCenter}
        zoom={16}
        zoomControl={false}
        className="w-full h-full"
      >
        <MapAutoCenter center={currentCenter} />

        {/* Voyager / CartoDB Topographic Style */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {/* Planned Route Line (Faint / Reference) */}
        {route && (
          <Polyline
            positions={route.pathCoordinates}
            pathOptions={{
              color: '#78716C',
              weight: 4,
              opacity: 0.5,
              dashArray: '6, 6'
            }}
          />
        )}

        {/* Active Recorded Breadcrumb Trail */}
        {breadcrumbPath.length > 1 && (
          <Polyline
            positions={breadcrumbPath}
            pathOptions={{
              color: '#EA580C',
              weight: 6,
              opacity: 0.95,
              lineCap: 'round',
              lineJoin: 'round'
            }}
          />
        )}

        {/* Live User Marker */}
        <Marker position={currentCenter} icon={userLocationIcon} />
      </MapContainer>

      {/* Live GPS Signal Overlay Pill */}
      <div className="absolute top-4 left-4 z-[1000] flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-950/90 backdrop-blur-md border border-stone-800 text-xs font-bold text-stone-200 shadow-xl">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
        <span>GPS Tracking Active</span>
        <span className="text-[10px] text-amber-400 font-mono">±3m accuracy</span>
      </div>
    </div>
  );
};
