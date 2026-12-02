'use client';

import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Averexa Global',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#162621] via-[#1C302A] to-[#0F1C18] text-[#D8D3C8] p-6 text-center ${className}`}
      >
        <Building2 className="w-7 h-7 text-[#C85028] mb-3" strokeWidth={1.5} />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8C2BD]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
