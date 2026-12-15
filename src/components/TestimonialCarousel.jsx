import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function TestimonialCarousel({ testimonials }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="relative">
      <div
        className="font-editorial text-[5.5rem] sm:text-[7rem] leading-none text-[#C5A46D]/55 select-none -mb-6 sm:-mb-8"
        aria-hidden="true"
      >
        “
      </div>

      <div aria-live="polite" className="min-h-[210px] sm:min-h-[190px] flex flex-col justify-between">
        <div>
          <span className="inline-block mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#987342] border border-[#DCD6CB] bg-[#FFFFFF] px-3 py-1 rounded-[3px]">
            {current.label}
          </span>

          <blockquote className="font-editorial text-[1.65rem] sm:text-[2.1rem] lg:text-[2.35rem] leading-[1.3] text-[#101D2C] font-medium">
            “{current.quote}”
          </blockquote>
        </div>

        <div className="mt-8 pt-6 border-t border-[#DCD6CB] flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[15px] font-semibold text-[#101D2C]">— {current.author}</p>
            <p className="text-[13px] text-[#626C75]">{current.role} (Illustrative Sample)</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Select sample testimonial">
              {testimonials.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View sample testimonial ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isSelected ? 'w-8 bg-[#101D2C]' : 'w-2.5 bg-[#DCD6CB] hover:bg-[#987342]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous sample testimonial"
                className="inline-flex items-center justify-center h-[44px] w-[44px] rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#101D2C] hover:border-[#101D2C] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next sample testimonial"
                className="inline-flex items-center justify-center h-[44px] w-[44px] rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#101D2C] hover:border-[#101D2C] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
