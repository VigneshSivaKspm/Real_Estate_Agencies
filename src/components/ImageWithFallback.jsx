import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

export function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  aspectLabel,
  ...rest
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || 'Illustrative architectural photograph'}
        className={`flex flex-col items-center justify-center bg-[#EDE8DF] text-[#626C75] border border-[#DCD6CB] px-6 text-center ${className}`}
      >
        <Building2 className="h-8 w-8 stroke-[1.5] text-[#987342] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#101D2C]">
          LEO Properties Showcase
        </span>
        {aspectLabel && (
          <span className="mt-1 text-[11px] text-[#626C75]">{aspectLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
}
