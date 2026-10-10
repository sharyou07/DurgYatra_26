import React, { useState, useEffect } from 'react';
import { fortService } from '../services/fortService';
import { Fort, DifficultyLevel } from '../types';
import { SearchBar } from '../components/common/SearchBar';
import { FilterChips } from '../components/common/FilterChips';
import { FortCard } from '../components/fort/FortCard';
import { FortCardSkeleton } from '../components/common/SkeletonLoader';
import { EmptyState } from '../components/common/EmptyState';
import { List, Map as MapIcon, Compass, Mountain, MapPin, Star, ArrowRight } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Link } from 'react-router-dom';

const createFortPin = (difficulty: string) => {
  const color =
    difficulty === 'Easy'
      ? '#16a34a'
      : difficulty === 'Moderate'
      ? '#d97706'
      : difficulty === 'Hard'
      ? '#ea580c'
      : '#b91c1c';

  return L.divIcon({
    className: 'custom-fort-marker',
    html: `
      <div style="
        background: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 14px rgba(0,0,0,0.7);
        border: 2px solid #ffffff;
        font-size: 15px;
      ">
        🚩
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18]
  });
};

export const ExplorePage: React.FC = () => {
  const [forts, setForts] = useState<Fort[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'All'>('All');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  useEffect(() => {
    setLoading(true);
    fortService
      .getForts({
        difficulty: selectedDifficulty,
        district: selectedDistrict !== 'All' ? selectedDistrict : undefined,
        searchQuery
      })
      .then((res) => {
        setForts(res);
        setLoading(false);
      });
  }, [searchQuery, selectedDifficulty, selectedDistrict]);

  const difficultyOptions = [
    { id: 'All' as const, label: 'All Levels' },
    { id: 'Easy' as const, label: 'Easy' },
    { id: 'Moderate' as const, label: 'Moderate' },
    { id: 'Hard' as const, label: 'Hard' }
  ];

  const districtOptions = [
    { id: 'All', label: 'All Districts' },
    { id: 'Pune', label: 'Pune' },
    { id: 'Ahmednagar', label: 'Ahmednagar' },
    { id: 'Satara', label: 'Satara' },
    { id: 'Raigad', label: 'Raigad' }
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Header & View Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-stone-100 font-display tracking-tight">
            Explore Sahyadri Forts
          </h1>
          <p className="text-xs sm:text-sm text-stone-400">
            Find mountain citadels, gateway passes, and verified water cisterns across Maharashtra.
          </p>
        </div>

        {/* View Toggle (List vs Map) */}
        <div className="flex items-center p-1 rounded-2xl bg-stone-900 border border-stone-800 self-start sm:self-auto">
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'list'
                ? 'bg-amber-600 text-stone-950 font-black shadow-md shadow-amber-950/40'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <List className="w-4 h-4" />
            <span>List View</span>
          </button>

          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'map'
                ? 'bg-amber-600 text-stone-950 font-black shadow-md shadow-amber-950/40'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <MapIcon className="w-4 h-4" />
            <span>Interactive Map</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-3 glass-panel rounded-3xl p-4 sm:p-5 border border-stone-800 bg-[#141722]/90">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by fort name, district, waterfall, or feature (e.g., Rajgad, caves, cistern)..."
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          {/* Difficulty Chips */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-stone-500 hidden sm:inline">
              Difficulty:
            </span>
            <FilterChips
              options={difficultyOptions}
              selected={selectedDifficulty}
              onSelect={setSelectedDifficulty}
            />
          </div>

          {/* District Chips */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-stone-500 hidden sm:inline">
              District:
            </span>
            <FilterChips
              options={districtOptions}
              selected={selectedDistrict}
              onSelect={setSelectedDistrict}
            />
          </div>
        </div>
      </div>

      {/* Main Content: List or Map View */}
      {viewMode === 'list' ? (
        <div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <FortCardSkeleton />
              <FortCardSkeleton />
              <FortCardSkeleton />
              <FortCardSkeleton />
              <FortCardSkeleton />
              <FortCardSkeleton />
            </div>
          ) : forts.length === 0 ? (
            <EmptyState
              title="No forts found"
              description="No fortresses match your current filter parameters. Try clearing the filter."
              actionText="Reset Filters"
              onAction={() => {
                setSearchQuery('');
                setSelectedDifficulty('All');
                setSelectedDistrict('All');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {forts.map((fort) => (
                <FortCard key={fort.id} fort={fort} />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* MAP VIEW */
        <div className="relative h-[600px] w-full rounded-3xl overflow-hidden border border-stone-800 shadow-2xl">
          <MapContainer
            center={[18.5204, 73.8567]} // Maharashtra Pune center
            zoom={9}
            scrollWheelZoom={true}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            {forts.map((fort) => (
              <Marker
                key={fort.id}
                position={[fort.coordinates.lat, fort.coordinates.lng]}
                icon={createFortPin(fort.difficulty)}
              >
                <Popup>
                  <div className="p-3 text-left w-56">
                    <img
                      src={fort.coverImage}
                      alt={fort.name}
                      className="w-full h-24 object-cover rounded-xl mb-2"
                    />
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-stone-100 font-display">{fort.name}</span>
                      <span className="text-amber-400 flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400" /> {fort.rating}
                      </span>
                    </div>

                    <p className="text-[11px] text-stone-400 mb-2">
                      {fort.district} · {fort.distanceKm} km · {fort.altitudeM} m MSL
                    </p>

                    <Link
                      to={`/fort/${fort.id}`}
                      className="block w-full text-center py-1.5 rounded-lg bg-amber-600 text-stone-950 text-xs font-bold hover:bg-amber-500 transition-colors"
                    >
                      View Fort Dossier
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Floating Marker Legend */}
          <div className="absolute bottom-4 left-4 z-[1000] glass-panel bg-[#12141c]/95 rounded-2xl p-3 text-xs font-semibold text-stone-300 space-y-1 shadow-2xl border border-stone-800">
            <p className="text-[10px] uppercase font-bold text-stone-500 mb-1">Trail Grade</p>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500" /> Easy
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Moderate
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-orange-500" /> Hard
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
