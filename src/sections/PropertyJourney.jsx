import React from 'react';
import { Compass, Search, KeyRound, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description: 'Begin with your lifestyle, location preferences and property requirements.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Discover',
    description: 'Explore thoughtfully presented property options that reflect your priorities.',
    icon: Search,
  },
  {
    number: '03',
    title: 'Experience',
    description:
      'Evaluate spaces, layouts, surroundings and practical considerations through a property visit.',
    icon: KeyRound,
  },
  {
    number: '04',
    title: 'Decide',
    description:
      'Review documentation, professional advice and financial considerations before making an informed decision.',
    icon: ShieldCheck,
  },
];

export function PropertyJourney() {
  return (
    <section
      id="journey"
      className="section-spacing bg-[#EDE8DF] border-y border-[#DCD6CB]"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="THE DISCOVERY PROCESS"
          title="From First Look to Your Next Chapter."
          description="A structured four-stage framework illustrating how considered property evaluation unfolds."
        />

        {/* Desktop Horizontal Process / Mobile Vertical Timeline */}
        <div className="mt-12 lg:mt-16 relative">
          {/* Desktop Horizontal Connecting Gold Line */}
          <div
            className="hidden lg:block absolute top-[44px] left-0 right-0 h-[1px] bg-[#C5A46D]/60"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 relative">
            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className="relative pl-12 lg:pl-0"
                >
                  {/* Mobile Vertical Connecting Gold Line */}
                  {idx < JOURNEY_STEPS.length - 1 && (
                    <span
                      className="lg:hidden absolute left-[18px] top-11 bottom-[-40px] w-[1px] bg-[#C5A46D]/60"
                      aria-hidden="true"
                    />
                  )}

                  {/* Mobile Node */}
                  <span
                    className="lg:hidden absolute left-0 top-1 inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#987342]/45 bg-[#F8F5EF] text-[#101D2C]"
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4 stroke-[1.6]" />
                  </span>

                  {/* Desktop Header Row with Step Number & Icon */}
                  <div className="hidden lg:flex items-center justify-between mb-6 pr-4">
                    <span className="font-editorial text-[3.25rem] leading-none font-semibold text-[#101D2C] bg-[#EDE8DF] pr-4">
                      {step.number}
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#987342]/40 bg-[#F8F5EF] text-[#101D2C]">
                      <Icon className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Mobile Step Number */}
                  <span className="lg:hidden block text-[11.5px] font-semibold tracking-[0.18em] text-[#987342] mb-1">
                    STEP {step.number}
                  </span>

                  <h3 className="font-editorial text-[1.65rem] sm:text-[1.85rem] font-semibold text-[#101D2C]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#626C75]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
