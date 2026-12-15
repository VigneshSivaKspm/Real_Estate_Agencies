import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="LEO Properties Architectural Showcase"
      className="relative min-h-[680px] sm:min-h-[740px] lg:min-h-[800px] flex items-center overflow-hidden bg-[#08131F] pb-24 sm:pb-28 pt-16 sm:pt-20"
    >
      {/* Background Architectural Photograph — Eager loaded for LCP */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <ImageWithFallback
          src="/assets/images/hero/hero-villa.jpg"
          alt="Illustrative contemporary architectural villa with double-height glazing, natural stone and landscaped garden at dusk"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center hero-image-animate"
          aspectLabel="Illustrative Contemporary Villa"
        />
        {/* Refined dark navy gradient overlay for editorial contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#08131F]/92 via-[#08131F]/70 to-[#08131F]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#08131F]/80 via-transparent to-[#08131F]/35"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Architectural Line Detailing */}
      <div
        className="pointer-events-none absolute inset-y-0 left-6 sm:left-10 lg:left-16 hidden sm:block z-10"
        aria-hidden="true"
      >
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#C5A46D]/30 to-transparent" />
      </div>

      <div className="container-editorial relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left-Aligned Editorial Typography */}
          <div className="lg:col-span-8 xl:col-span-7">
            <div className="hero-eyebrow-animate inline-flex items-center gap-3 mb-5 sm:mb-6">
              <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#E4D3B3]">
                CURATED REAL ESTATE EXPERIENCES
              </span>
            </div>

            <h1 className="text-hero-display text-[#F8F5EF]">
              <span className="block hero-line-1">Find a Place</span>
              <span className="block hero-line-2 italic font-medium text-[#E4D3B3] mt-1">
                Beyond Ordinary.
              </span>
            </h1>

            <p className="hero-desc-animate mt-6 max-w-xl text-[15px] sm:text-[16.5px] leading-[1.72] text-[#DCD6CB]">
              Discover thoughtfully selected residences, premium villas, commercial spaces and
              exceptional land opportunities designed around your aspirations.
            </p>

            <div className="hero-cta-animate mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#properties"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-[4px] bg-[#C5A46D] text-[#101D2C] text-[13.5px] font-semibold tracking-[0.04em] hover:bg-[#E4D3B3] transition-colors"
              >
                <span>Explore Properties</span>
                <ArrowUpRight
                  className="h-4 w-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-[4px] border border-[#E4D3B3]/55 text-[#F8F5EF] text-[13.5px] font-semibold tracking-[0.04em] hover:bg-[#F8F5EF] hover:text-[#101D2C] hover:border-[#F8F5EF] transition-colors"
              >
                <span>Discover Our Approach</span>
              </a>
            </div>
          </div>

          {/* Lower-Right Floating Property Caption */}
          <div className="lg:col-span-4 xl:col-span-5 flex lg:justify-end">
            <div className="hero-caption-animate max-w-xs border-l-2 border-[#C5A46D] pl-4 py-1 bg-[#08131F]/45 backdrop-blur-[2px] rounded-r-[4px] pr-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
                {BRAND_CONFIG.demonstration.heroCaption}
              </p>
              <p className="mt-1.5 font-editorial text-[1.15rem] leading-snug text-[#F8F5EF]">
                Architecture that redefines everyday living.
              </p>
              <p className="mt-1 text-[11px] text-[#DCD6CB]/80">
                Illustrative property photography.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="hidden lg:flex absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-[#E4D3B3]/70">
        <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
        <ChevronDown className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
      </div>
    </section>
  );
}
