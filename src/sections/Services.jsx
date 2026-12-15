import React from 'react';
import {
  House,
  Building2,
  Map,
  Landmark,
  FileCheck2,
  KeyRound,
  Camera,
  Handshake,
  ArrowRight,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

const ICON_MAP = {
  House,
  Building2,
  Map,
  Landmark,
  FileCheck2,
  KeyRound,
  Camera,
  Handshake,
};

export function Services() {
  return (
    <section id="services" className="section-spacing bg-[#F8F5EF]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Introduction + Architectural Photograph */}
          <div className="lg:col-span-5 lg:sticky lg:top-28" data-aos="fade-up">
            <SectionHeading
              eyebrow="SPECIALIST ADVISORY"
              title="Expertise at Every Step."
              description="Property-focused guidance designed to simplify the decisions that matter most."
            />

            <div className="mt-8 aspect-[4/5] rounded-[6px] overflow-hidden border border-[#DCD6CB] bg-[#EDE8DF]">
              <ImageWithFallback
                src="/assets/images/architecture/services-arch.jpg"
                alt="Illustrative architectural staircase and sunlit gallery corridor"
                className="h-full w-full object-cover"
                aspectLabel="Architectural Advisory"
              />
            </div>

            <p className="mt-3 text-[12px] text-[#626C75]">
              Illustrative architectural photography — service descriptions represent consultation frameworks.
            </p>
          </div>

          {/* Right Numbered Editorial Service Rows */}
          <div className="lg:col-span-7 divide-y divide-[#DCD6CB] border-y border-[#DCD6CB]">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || House;
              return (
                <article
                  key={service.id}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 50}
                  className="group py-6 sm:py-7 flex items-start gap-5 sm:gap-7 transition-colors"
                >
                  <div className="flex items-center gap-3.5 shrink-0 pt-1">
                    <span className="text-[12px] font-semibold tracking-[0.16em] text-[#987342]">
                      {service.number}
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#101D2C] transition-colors duration-300 group-hover:border-[#101D2C] group-hover:bg-[#101D2C] group-hover:text-[#F8F5EF]">
                      <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-editorial text-[1.45rem] sm:text-[1.65rem] font-semibold text-[#101D2C] leading-snug group-hover:text-[#987342] transition-colors">
                        {service.title}
                      </h3>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#987342] stroke-[1.6] opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#626C75]">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
