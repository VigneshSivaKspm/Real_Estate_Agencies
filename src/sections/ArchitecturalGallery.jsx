import React from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function ArchitecturalGallery({ onOpenLightbox }) {
  return (
    <section id="gallery" className="section-spacing bg-[#F8F5EF]">
      <div className="container-editorial">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="ARCHITECTURAL GALLERY"
            title="Spaces Worth Imagining."
            description="An architectural showcase celebrating thoughtful design, natural light, exceptional materials and contemporary living."
          />

          <DemoNotice message="Illustrative architecture photography — gallery does not depict actual LEO Properties listings." />
        </div>

        {/* Masonry-Inspired Editorial Grid */}
        <div
          data-aos="fade-up"
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(idx)}
              aria-label={`Open architectural gallery image: ${item.title}`}
              className={`group relative overflow-hidden rounded-[6px] border border-[#DCD6CB] bg-[#EDE8DF] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A46D] ${item.spanClass} ${item.aspectClass}`}
            >
              <ImageWithFallback
                src={item.image}
                alt={item.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                aspectLabel={item.title}
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#08131F]/85 via-[#08131F]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                aria-hidden="true"
              />

              <div className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#F8F5EF]/35 bg-[#08131F]/50 text-[#F8F5EF] opacity-85 group-hover:opacity-100 group-hover:bg-[#C5A46D] group-hover:text-[#101D2C] group-hover:border-[#C5A46D] transition-all">
                <Maximize2 className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-[#F8F5EF]">
                <h3 className="font-editorial text-[1.25rem] sm:text-[1.4rem] font-semibold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12px] sm:text-[12.5px] text-[#DCD6CB] line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
