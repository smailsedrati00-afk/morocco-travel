import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { resolveImageUrl } from '../utils/urls';

interface MoroccanImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const MoroccanImage: React.FC<MoroccanImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#171412] via-[#2A1D13] to-[#0B0B0B] flex flex-col items-center justify-center p-4 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 moroccan-zellij-bg opacity-60" />
        <svg
          viewBox="0 0 400 180"
          className="absolute bottom-0 inset-x-0 w-full h-24 text-[#FF7900]/15 pointer-events-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 180 L0 120 Q80 65 170 110 T330 85 L400 110 L400 180 Z" fill="currentColor" />
          <path d="M180 120 L180 75 L190 65 L200 75 L200 120 Z" fill="#E5A644" fillOpacity="0.2" />
        </svg>
        <Compass className="w-7 h-7 text-[#FF7900] mb-2 relative z-10" />
        <p className="text-sm font-semibold text-white relative z-10 line-clamp-2">{fallbackTitle || alt}</p>
        {fallbackSubtitle && (
          <p className="text-xs text-[#D9B98C] mt-1 relative z-10 line-clamp-1">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#171412] ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#171412] via-[#231D19] to-[#171412]"
          aria-hidden="true"
        />
      )}
      <img
        src={resolveImageUrl(src)}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
