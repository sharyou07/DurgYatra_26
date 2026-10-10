import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fortService } from '../services/fortService';
import { useAuth } from '../context/AuthContext';
import { useDiscoveries } from '../context/DiscoveryContext';
import { Fort, DiscoveryType, Coordinates } from '../types';
import { DiscoveryPinPicker } from '../components/discovery/DiscoveryPinPicker';
import { ImageUploader } from '../components/common/ImageUploader';
import {
  Compass,
  Droplets,
  Eye,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Send
} from 'lucide-react';

export const SuggestDiscoveryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { submitDiscovery } = useDiscoveries();

  const [fort, setFort] = useState<Fort | null>(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [selectedType, setSelectedType] = useState<DiscoveryType>('WATERFALL');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [coordinates, setCoordinates] = useState<Coordinates>({ lat: 18.2475, lng: 73.6815 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!id) return;
    fortService.getFortById(id).then((f) => {
      setFort(f);
      if (f) {
        setCoordinates({ lat: f.coordinates.lat - 0.003, lng: f.coordinates.lng + 0.002 });
      }
      setLoading(false);
    });
  }, [id]);

  const discoveryTypes: { type: DiscoveryType; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      type: 'WATERFALL',
      label: 'Waterfall',
      icon: <Droplets className="w-5 h-5 text-sky-400" />,
      desc: 'Seasonal plunge pool or cascading water stream'
    },
    {
      type: 'VIEWPOINT',
      label: 'Viewpoint',
      icon: <Eye className="w-5 h-5 text-amber-400" />,
      desc: 'Sunrise cliff, cloud inversion spot, or scenic ridge'
    },
    {
      type: 'WATER_SOURCE',
      label: 'Water Cistern',
      icon: <Droplets className="w-5 h-5 text-cyan-400" />,
      desc: 'Perennial natural rock spring or potable tank'
    },
    {
      type: 'ALTERNATE_PATH',
      label: 'Alternate Path',
      icon: <Compass className="w-5 h-5 text-emerald-400" />,
      desc: 'Less crowded forest shortcut or shepherd ridge'
    },
    {
      type: 'DANGER_ZONE',
      label: 'Danger Zone',
      icon: <AlertTriangle className="w-5 h-5 text-rose-400" />,
      desc: 'Loose scree, broken safety cable, or hazard alert'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fort || !title.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      await submitDiscovery({
        fortId: fort.id,
        fortName: fort.name,
        type: selectedType,
        title: title.trim(),
        description: description.trim(),
        photoUrl:
          photos[0] ||
          'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&auto=format&fit=crop&q=80',
        coordinates,
        submittedBy: user
      });
      setIsSuccess(true);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-stone-400 font-display">Loading fort telemetry location...</div>;
  }

  if (!fort) {
    return (
      <div className="py-20 text-center text-stone-400">
        Fort not found. <Link to="/explore" className="text-amber-400 underline">Back to Explore</Link>
      </div>
    );
  }

  // SUCCESS STATE
  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-amber-600/15 border border-amber-600/30 text-amber-400 flex items-center justify-center mx-auto shadow-xl shadow-amber-950/40">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black text-stone-100 font-display">Discovery Submitted!</h2>
          <p className="text-sm text-stone-300 max-w-md mx-auto leading-relaxed">
            Thanks for helping the DurgYatra community! Your discovery has been logged with coordinates and submitted to the Fort Admin moderation cell.
          </p>
        </div>

        {/* Status Card */}
        <div className="glass-panel rounded-2xl p-4 bg-[#121620]/90 border border-amber-600/30 text-left flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-600/15 text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-stone-300 uppercase tracking-wider font-display">Current Status</p>
              <p className="text-sm font-extrabold text-amber-400">PENDING ADMIN REVIEW</p>
            </div>
          </div>

          <span className="text-xs text-stone-400 font-mono">
            {coordinates.lat.toFixed(4)}°, {coordinates.lng.toFixed(4)}°
          </span>
        </div>

        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            onClick={() => navigate(`/fort/${fort.id}`)}
            className="px-6 py-3 rounded-xl bg-stone-900 border border-stone-800 text-stone-200 text-xs font-bold hover:bg-stone-800 cursor-pointer"
          >
            Back to Fort Overview
          </button>

          <Link
            to="/admin/discoveries"
            className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-bold shadow-lg shadow-amber-950/40"
          >
            Review in Admin Portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 text-left">
      {/* Back button & Header */}
      <div>
        <Link
          to={`/fort/${fort.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-amber-400 mb-3 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {fort.name}</span>
        </Link>

        <h1 className="text-3xl font-black text-stone-100 font-display tracking-tight">
          Suggest a Discovery on {fort.name}
        </h1>
        <p className="text-xs sm:text-sm text-stone-400 mt-1">
          Help fellow trekkers discover hidden waterfalls, fresh water springs, viewpoints, or safety hazards.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Select Discovery Type */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-stone-800 bg-[#121620]/80 space-y-3">
          <label className="text-sm font-bold text-stone-200 font-display block">
            1. Select Discovery Type
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {discoveryTypes.map((item) => {
              const isSelected = selectedType === item.type;
              return (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => setSelectedType(item.type)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'border-amber-500 bg-amber-950/20 shadow-md ring-1 ring-amber-500/40'
                      : 'border-stone-800 bg-stone-950/60 hover:border-stone-700'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-stone-900 border border-stone-800 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-stone-100">{item.label}</h5>
                    <p className="text-[10px] text-stone-400 mt-0.5 line-clamp-2">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Drop Location Pin on Map */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-stone-800 bg-[#121620]/80 space-y-3">
          <label className="text-sm font-bold text-stone-200 font-display block">
            2. GPS Pinpoint Location
          </label>
          <DiscoveryPinPicker
            initialCenter={fort.coordinates}
            value={coordinates}
            onChange={setCoordinates}
            height="260px"
          />
        </div>

        {/* Step 3: Title & Description */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-stone-800 bg-[#121620]/80 space-y-4">
          <label className="text-sm font-bold text-stone-200 font-display block">
            3. Discovery Details
          </label>

          <div>
            <label className="text-xs font-bold text-stone-300 block mb-1">
              Discovery Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Hidden Waterfall Cascade below Rock Traverse"
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-stone-300 block mb-1">
              Detailed Description & Landmark Clues *
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe how to reach this spot, trail markings, water potability, or specific hazards to watch out for..."
              className="w-full bg-stone-950 border border-stone-800 rounded-xl p-4 text-xs sm:text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Photo Uploader */}
          <div className="pt-2">
            <ImageUploader
              onImagesSelected={setPhotos}
              maxImages={3}
              label="Attach Discovery Photos"
              helperText="Upload photos showing the water spot or trail view"
            />
          </div>
        </div>

        {/* Submit Action */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={() => navigate(`/fort/${fort.id}`)}
            className="px-5 py-3 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 text-xs font-bold hover:bg-stone-800 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting || !title.trim() || !description.trim()}
            className="px-8 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Submit for Review</span>
          </button>
        </div>
      </form>
    </div>
  );
};
