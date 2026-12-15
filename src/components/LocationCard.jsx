import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export function LocationCard({ location, onSelect, className = '', isLead = false }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(location.city)}
      className={`group relative overflow-hidden rounded-[6px] border border-[#DCD6CB]/20 bg-[#08131F] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A46D] ${className}`}
    >
      <ImageWithFallback
        src={location.image}
        alt={location.imageAlt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        aspectLabel={location.city}
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-[#08131F]/95 via-[#08131F]/35 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
            Tamil Nadu
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#E4D3B3]/35 bg-[#08131F]/55 text-[#F8F5EF] transition-colors duration-300 group-hover:bg-[#C5A46D] group-hover:text-[#101D2C] group-hover:border-[#C5A46D]">
            <ArrowUpRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
          </span>
        </div>

        <div>
          <h3
            className={`font-editorial font-semibold text-[#F8F5EF] leading-tight ${
              isLead ? 'text-[2rem] sm:text-[2.35rem]' : 'text-[1.55rem] sm:text-[1.7rem]'
            }`}
          >
            {location.city}
          </h3>
          <p className="mt-1.5 text-[13px] leading-[1.55] text-[#DCD6CB]">
            {location.subtitle}
          </p>
        </div>
      </div>
    </button>
  );
}
