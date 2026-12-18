'use client';

import { useRef, useState } from 'react';
import { CloudUpload, ImageIcon, X } from 'lucide-react';

interface ImageUploadProps {
  onFileSelect: (file: File, previewUrl: string) => void;
  previewUrl: string | null;
  disabled?: boolean;
}

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_LONG_EDGE = 1536; // compress to this before upload

async function compressImage(file: File): Promise<File> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const { naturalWidth: w, naturalHeight: h } = img;
      const longEdge = Math.max(w, h);
      let targetW = w;
      let targetH = h;
      if (longEdge > MAX_LONG_EDGE) {
        const ratio = MAX_LONG_EDGE / longEdge;
        targetW = Math.round(w * ratio);
        targetH = Math.round(h * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(file); return; }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      canvas.toBlob(
        (blob) => {
          if (!blob) { resolve(file); return; }
          resolve(new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), { type: 'image/jpeg' }));
        },
        'image/jpeg',
        0.9,
      );
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Failed to load image')); };
    img.src = url;
  });
}

export default function ImageUpload({ onFileSelect, previewUrl, disabled }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [compressing, setCompressing] = useState(false);
  const [dragging, setDragging] = useState(false);

  const processFile = async (file: File) => {
    setError('');
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Please upload a PNG, JPEG, or WEBP image.');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError('Image must be under 50MB.');
      return;
    }
    setCompressing(true);
    try {
      const compressed = await compressImage(file);
      const preview = URL.createObjectURL(compressed);
      onFileSelect(compressed, preview);
    } catch {
      setError('Could not process image. Please try another file.');
    } finally {
      setCompressing(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleReset = () => {
    setError('');
    onFileSelect(null as unknown as File, null as unknown as string);
  };

  if (previewUrl) {
    return (
      <div className="relative rounded-xl overflow-hidden border border-border bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previewUrl}
          alt="Uploaded car"
          className="w-full max-h-72 object-cover"
        />
        {!disabled && (
          <button
            onClick={handleReset}
            className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/70 hover:bg-black/90 text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
          >
            <X size={12} />
            Change photo
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload car photo"
        onClick={() => !disabled && !compressing && inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && !disabled && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={disabled ? undefined : handleDrop}
        className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed py-12 px-6 cursor-pointer transition-colors select-none ${
          dragging
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/60 bg-card'
        } ${disabled || compressing ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
      >
        {compressing ? (
          <>
            <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Preparing image…</p>
          </>
        ) : (
          <>
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              {dragging
                ? <ImageIcon size={28} style={{ color: 'oklch(0.76 0.14 86)' }} />
                : <CloudUpload size={28} style={{ color: 'oklch(0.76 0.14 86)' }} />
              }
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                {dragging ? 'Drop to upload' : 'Drag your car photo here'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">or click to browse &bull; PNG, JPEG, WEBP</p>
            </div>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleChange}
        disabled={disabled || compressing}
      />
      {error && (
        <p className="mt-2 text-xs text-red-400 flex items-center gap-1.5">
          <X size={12} />
          {error}
        </p>
      )}
    </div>
  );
}
