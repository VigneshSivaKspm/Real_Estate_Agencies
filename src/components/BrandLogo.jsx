import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function BrandLogo({
  variant = 'light',
  showTagline = false,
  size = 'desktop',
  onClick,
  href = '#home',
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.logo.localPath);

  const handleImgError = () => {
    if (imgSrc !== BRAND_CONFIG.logo.remoteUrl) {
      setImgSrc(BRAND_CONFIG.logo.remoteUrl);
    }
  };

  const isDarkSurface = variant === 'dark';
  const heightClass = size === 'mobile' ? 'h-[36px] w-[36px]' : 'h-[44px] w-[44px] lg:h-[46px] lg:w-[46px]';

  const content = (
    <span className="inline-flex items-center gap-3">
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] transition-colors ${
          isDarkSurface
            ? 'bg-[#F8F5EF] p-1.5 border border-[#DCD6CB]/30'
            : 'bg-transparent'
        }`}
      >
        <img
          src={imgSrc}
          alt={BRAND_CONFIG.logo.alt}
          onError={handleImgError}
          className={`${heightClass} w-auto object-contain select-none`}
          decoding="async"
        />
      </span>
      <span className="flex flex-col text-left leading-none">
        <span
          className={`font-editorial text-[1.35rem] sm:text-[1.5rem] lg:text-[1.6rem] font-semibold tracking-tight ${
            isDarkSurface ? 'text-[#F8F5EF]' : 'text-[#101D2C]'
          }`}
        >
          <span className="tracking-[0.02em]">LEO</span>{' '}
          <span className="font-medium">Properties</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 hidden sm:block text-[10px] font-medium uppercase tracking-[0.16em] ${
              isDarkSurface ? 'text-[#E4D3B3]' : 'text-[#987342]'
            }`}
          >
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className="inline-flex items-center rounded-[4px] focus-visible:outline-2 focus-visible:outline-[#C5A46D]"
        aria-label={`${BRAND_CONFIG.businessName} — Return to top`}
      >
        {content}
      </a>
    );
  }

  return content;
}
