import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

const STANDARDS = [
  {
    number: '01',
    title: 'Location & Accessibility',
    description:
      'Consider proximity to important facilities, transport routes and everyday requirements.',
  },
  {
    number: '02',
    title: 'Architectural Quality',
    description:
      'Explore layouts, ventilation, natural lighting and practical space utilisation.',
  },
  {
    number: '03',
    title: 'Documentation Awareness',
    description:
      'Emphasise the importance of independently reviewing ownership, relevant approvals and applicable registrations.',
  },
  {
    number: '04',
    title: 'Lifestyle Compatibility',
    description:
      'Evaluate how a property fits everyday living, family needs and future plans.',
  },
  {
    number: '05',
    title: 'Transparent Pricing',
    description:
      'Present indicative sample prices without misleading hidden-cost claims.',
  },
  {
    number: '06',
    title: 'Long-Term Considerations',
    description:
      'Encourage buyers to consider maintenance, surrounding infrastructure and personal financial suitability.',
  },
];

export function SelectionStandards() {
  return (
    <section
      id="standards"
      aria-label="Our Property Selection Standards"
      className="section-spacing bg-[#08131F] text-[#F8F5EF]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Six Numbered Principles */}
          <div className="lg:col-span-6" data-aos="fade-right">
            <SectionHeading
              theme="dark"
              eyebrow="CURATION PRINCIPLES"
              title={
                <>
                  Selected With Purpose.
                  <br />
                  Presented With Clarity.
                </>
              }
              description="Meaningful property decisions require more than attractive photographs. Our demonstration approach highlights the practical considerations behind every property discovery."
            />

            <div className="mt-10 divide-y divide-[#DCD6CB]/15 border-y border-[#DCD6CB]/15">
              {STANDARDS.map((item) => (
                <div key={item.number} className="py-5 flex items-start gap-5">
                  <div className="shrink-0 pt-1">
                    <span className="block text-[11.5px] font-semibold tracking-[0.18em] text-[#C5A46D]">
                      {item.number}
                    </span>
                    <span className="mt-2 block h-[1px] w-6 bg-[#C5A46D]/60" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-[1.4rem] font-semibold text-[#F8F5EF]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.7] text-[#DCD6CB]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Large Architectural Image */}
          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="aspect-[4/3] lg:aspect-[5/6] rounded-[6px] overflow-hidden border border-[#DCD6CB]/20 bg-[#101D2C]">
              <ImageWithFallback
                src="/assets/images/architecture/standards-arch.jpg"
                alt="Illustrative modern architectural residence showcasing stone, concrete and warm timber detailing"
                className="h-full w-full object-cover"
                aspectLabel="Architectural Selection Standards"
              />
            </div>
            <p className="mt-3 text-[12px] text-[#DCD6CB]/75">
              Illustrative architecture. Demonstration listings are fictional and do not imply legal verification or inspection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
