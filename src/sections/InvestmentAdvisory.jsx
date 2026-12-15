import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

const EVALUATION_AREAS = [
  'Location and infrastructure considerations',
  'Property type and intended usage',
  'Ownership and legal documentation',
  'Maintenance and recurring expenses',
  'Affordability and financing considerations',
  'Potential risks and market uncertainty',
];

export function InvestmentAdvisory({ onExploreInvestment }) {
  return (
    <section
      id="investment"
      className="section-spacing bg-[#101D2C] text-[#F8F5EF]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Advisory Content */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <SectionHeading
              theme="dark"
              eyebrow="PROPERTY WITH PERSPECTIVE"
              title="Think Beyond Today."
              description="Real estate decisions can influence your lifestyle, business plans and long-term financial commitments. Explore property opportunities with a structured understanding of location, affordability, documentation and ownership responsibilities."
            />

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 border-t border-[#DCD6CB]/15">
              {EVALUATION_AREAS.map((area) => (
                <li key={area} className="flex items-start gap-2.5 text-[14px] text-[#DCD6CB]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border border-[#C5A46D]/45 bg-[#08131F] text-[#C5A46D]">
                    <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={onExploreInvestment}
                className="group inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[4px] bg-[#C5A46D] text-[#101D2C] text-[13.5px] font-semibold tracking-[0.04em] hover:bg-[#E4D3B3] transition-colors cursor-pointer"
              >
                <span>Explore Investment Collections</span>
                <ArrowUpRight
                  className="h-4 w-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-6">
              <DemoNotice
                variant="dark"
                message="Demonstration content only. No investment returns, rental yields or property appreciation are guaranteed."
              />
            </div>
          </div>

          {/* Right Architectural Aerial Visual */}
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="100">
            <div className="aspect-[16/11] rounded-[6px] overflow-hidden border border-[#DCD6CB]/20 bg-[#08131F]">
              <ImageWithFallback
                src="/assets/images/architecture/investment-aerial.jpg"
                alt="Illustrative dusk architectural aerial view of a planned modern urban district"
                className="h-full w-full object-cover"
                aspectLabel="Urban Development Perspective"
              />
            </div>
            <p className="mt-3 text-[12px] text-[#DCD6CB]/75">
              Illustrative urban development photography for architectural context.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
