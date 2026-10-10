import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTrek } from '../context/TrekContext';
import { usePosts } from '../context/PostContext';
import { TrekShareCard } from '../components/trek/TrekShareCard';
import { ImageUploader } from '../components/common/ImageUploader';
import { CompletedTrek } from '../types';
import confetti from 'canvas-confetti';
import { Share2, Sparkles } from 'lucide-react';

export const TrekSharePage: React.FC = () => {
  const { user } = useAuth();
  const { lastCompletedTrek } = useTrek();
  const { createPost } = usePosts();
  const navigate = useNavigate();

  // Fallback completed trek
  const trek: CompletedTrek = lastCompletedTrek || {
    id: `trek-${Date.now()}`,
    userId: user.id,
    fortId: 'fort-rajgad',
    fortName: 'Rajgad Fort',
    district: 'Pune',
    routeName: 'Main Route via Gunjavane (Chor Darwaza)',
    coverImage: 'https://images.unsplash.com/photo-1626014903708-309489569766?w=1200&auto=format&fit=crop&q=80',
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    stats: {
      distanceKm: 7.8,
      elevationGainM: 620,
      currentAltitudeM: 1376,
      durationSeconds: 13500,
      steps: 11200,
      currentSpeedKmh: 0,
      avgSpeedKmh: 2.08,
      paceMinKm: '28:50',
      caloriesBurned: 780
    },
    photos: [],
    caption: ''
  };

  const [caption, setCaption] = useState(
    `Completed the summit ascent to ${trek.fortName} via ${trek.routeName}. Recorded +${trek.stats.elevationGainM} m elevation gain and 1,376 m summit elevation at Balekilla. Water cisterns at Padmavati are clean and full. 🚩⛰️ #SahyadriTrekkers #DurgYatra #FortConservation`
  );
  const [photos, setPhotos] = useState<string[]>([]);
  const [isPublishing, setIsPublishing] = useState(false);

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  const handleShare = async () => {
    setIsPublishing(true);

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });

      await createPost({
        user,
        fort: {
          id: trek.fortId,
          name: trek.fortName,
          district: trek.district || 'Pune',
          state: 'Maharashtra'
        },
        trekStats: {
          distanceKm: trek.stats.distanceKm,
          elevationGainM: trek.stats.elevationGainM,
          duration: formatDuration(trek.stats.durationSeconds),
          steps: trek.stats.steps,
          routeName: trek.routeName
        },
        photos: photos.length > 0 ? photos : [trek.coverImage],
        caption: caption.trim()
      });

      setTimeout(() => {
        navigate('/home');
      }, 800);
    } catch (e) {
      console.error(e);
      setIsPublishing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 text-left py-4">
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600/15 text-amber-400 text-xs font-bold border border-amber-600/30 mb-1 font-display">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Summit Logged Successfully</span>
        </div>
        <h1 className="text-3xl font-black text-stone-100 font-display tracking-tight">
          Publish Field Report
        </h1>
        <p className="text-xs sm:text-sm text-stone-400">
          Share verified telemetry, water notes, and trail photos with the Sahyadri trekking community.
        </p>
      </div>

      {/* Auto-Generated Trek Summary Card */}
      <TrekShareCard trek={trek} previewPhoto={photos[0]} />

      {/* Photos & Caption Form */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-stone-800 bg-[#121620]/80 space-y-4">
        <div>
          <label className="text-xs font-bold text-stone-300 block mb-1">
            Trail Observations & Note
          </label>
          <textarea
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full bg-stone-950 border border-stone-800 rounded-2xl p-3.5 text-xs sm:text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Photo Uploader */}
        <ImageUploader
          onImagesSelected={setPhotos}
          maxImages={4}
          label="Add Summit & Trail Photos"
          helperText="Upload photos from your hike"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="px-5 py-3 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 text-xs font-bold hover:bg-stone-800 cursor-pointer"
        >
          Skip & Return Home
        </button>

        <button
          onClick={handleShare}
          disabled={isPublishing}
          className="px-8 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-sm shadow-xl shadow-amber-950/40 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span>{isPublishing ? 'Publishing...' : 'Publish to Feed'}</span>
        </button>
      </div>
    </div>
  );
};
