import React, { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImagesSelected: (urls: string[]) => void;
  maxImages?: number;
  initialImages?: string[];
  label?: string;
  helperText?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImagesSelected,
  maxImages = 4,
  initialImages = [],
  label = 'Add Trail Photos',
  helperText = 'Upload summit views, water sources, or rock patch captures'
}) => {
  const [images, setImages] = useState<string[]>(initialImages);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Curated high-resolution mountain trail photos
  const samplePhotos = [
    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1626014903708-309489569766?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80'
  ];

  const handleAddSample = (sampleUrl: string) => {
    if (images.length >= maxImages) return;
    const updated = [...images, sampleUrl];
    setImages(updated);
    onImagesSelected(updated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const objectUrl = URL.createObjectURL(file);
    const updated = [...images, objectUrl];
    setImages(updated);
    onImagesSelected(updated);
  };

  const handleRemove = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    onImagesSelected(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-200 font-display flex items-center gap-2">
          <Camera className="w-4 h-4 text-emerald-400" />
          {label}
        </label>
        <span className="text-xs text-slate-500 font-medium">
          {images.length} / {maxImages} max
        </span>
      </div>

      {/* Preview Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {images.map((url, idx) => (
          <div key={idx} className="relative aspect-video rounded-2xl overflow-hidden group border border-slate-700 bg-slate-800 shadow-md">
            <img src={url} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-950/80 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}

        {images.length < maxImages && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="aspect-video rounded-2xl border-2 border-dashed border-slate-700/80 hover:border-emerald-500/60 bg-slate-900/40 hover:bg-slate-900/80 flex flex-col items-center justify-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-all cursor-pointer p-3"
          >
            <ImageIcon className="w-6 h-6" />
            <span className="text-xs font-semibold">Upload Photo</span>
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Quick Select Archive */}
      {images.length < maxImages && (
        <div className="pt-2">
          <p className="text-xs text-slate-400 mb-2">{helperText} (or choose from recent trail captures):</p>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {samplePhotos.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAddSample(sample)}
                className="shrink-0 w-12 h-12 rounded-xl overflow-hidden border border-slate-700 hover:border-emerald-400 hover:scale-105 transition-all opacity-80 hover:opacity-100"
              >
                <img src={sample} alt="Sample" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
