import React from 'react';
import {
  Trees,
  Waves,
  Dumbbell,
  CarFront,
  Sparkles,
  Sofa,
  Footprints,
  ShieldCheck,
  Sun,
  Sprout,
} from 'lucide-react';
import { AMENITIES } from '../data/amenities';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

const ICON_MAP = {
  Trees,
  Waves,
  Dumbbell,
  CarFront,
  Sparkles,
  Sofa,
  Footprints,
  ShieldCheck,
  Sun,
  Sprout,
};

export function LifestyleAmenities() {
  return (
    <section
      id="lifestyle"
      aria-label="Lifestyle and Amenities"
      className="section-spacing bg-[#FFFFFF] border-t border-[#DCD6CB]"
    >
      <div className="container-editorial">
        <div className="relative">
          {/* Full-Width Lifestyle Photograph */}
          <div className="w-full lg:w-[82%] aspect-[16/10] sm:aspect-[16/9] rounded-[6px] overflow-hidden border border-[#DCD6CB] bg-[#EDE8DF]">
            <ImageWithFallback
              src="/assets/images/lifestyle/amenities-pool-garden.jpg"
              alt="Illustrative residential community pool surrounded by landscaped gardens and stone deck"
              className="h-full w-full object-cover"
              aspectLabel="Community Lifestyle & Gardens"
            />
          </div>

          {/* Overlapping Ivory Content Panel */}
          <div
            data-aos="fade-right"
            className="mt-6 lg:mt-0 lg:w-[54%] lg:ml-auto lg:-mt-56 relative z-10 bg-[#F8F5EF] border border-[#DCD6CB] rounded-[6px] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(16,29,44,0.08)]"
          >
            <SectionHeading
              eyebrow="EVERYDAY LIVING"
              title="Designed Around the Way You Live."
              description="Explore the lifestyle features commonly associated with thoughtfully planned residential communities."
            />

            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 pt-6 border-t border-[#DCD6CB]">
              {AMENITIES.map((amenity) => {
                const Icon = ICON_MAP[amenity.icon] || Trees;
                return (
                  <li key={amenity.id} className="flex items-center gap-3 text-[14px] font-medium text-[#20282F]">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#987342]">
                      <Icon className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                    </span>
                    <span>{amenity.label}</span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 pt-4 border-t border-[#DCD6CB] text-[12px] text-[#626C75]">
              Amenities vary by property. Features shown are illustrative examples.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
