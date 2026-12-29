import { useState } from 'react';
import { MEDIA_ASSETS, type MediaKey } from '../lib/media';

interface SafeImageProps {
  mediaKey: MediaKey;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
}

export function SafeImage({
  mediaKey,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  priority = false,
}: SafeImageProps) {
  const asset = MEDIA_ASSETS[mediaKey];
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#0F2238] via-[#17324F] to-[#14452F] text-white flex items-end p-6 ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 200 120"
          className="absolute inset-0 w-full h-full opacity-15"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M0 90 Q50 50 100 85 T200 70 L200 120 L0 120 Z" fill="#FFFFFF" />
          <circle cx="155" cy="30" r="18" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <path d="M25 18 H90 M25 28 H70" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
        <p className="relative text-sm font-medium text-white/90 max-w-xs">{asset.caption}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFF3F1] ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
