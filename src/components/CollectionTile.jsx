import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export function CollectionTile({ collection, onSelect, className = '', aosDelay = 0 }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(collection)}
      data-aos="zoom-in"
      data-aos-delay={aosDelay}
      className={`group relative w-full overflow-hidden rounded-[6px] border border-[#DCD6CB] bg-[#101D2C] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A46D] ${className}`}
    >
      <ImageWithFallback
        src={collection.image}
        alt={collection.imageAlt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        aspectLabel={collection.title}
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-[#08131F]/90 via-[#08131F]/35 to-[#08131F]/10 transition-opacity duration-300 group-hover:via-[#08131F]/45"
        aria-hidden="true"
      />

      <div className="absolute inset-0 p-6 sm:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E4D3B3]">
            {collection.number}
          </span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#E4D3B3]/40 bg-[#08131F]/45 text-[#F8F5EF] transition-all duration-300 group-hover:bg-[#C5A46D] group-hover:border-[#C5A46D] group-hover:text-[#101D2C]">
            <ArrowUpRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
          </span>
        </div>

        <div>
          <h3 className="font-editorial text-[1.7rem] sm:text-[2rem] font-semibold leading-tight text-[#F8F5EF]">
            {collection.title}
          </h3>
          <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#DCD6CB] max-w-md">
            {collection.description}
          </p>
        </div>
      </div>
    </button>
  );
}
