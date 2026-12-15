import React from 'react';
import { Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { ImageWithFallback } from '../components/ImageWithFallback';

const BRAND_PRINCIPLES = [
  'Thoughtfully Curated Properties',
  'Transparent Property Information',
  'Personalised Discovery',
  'Location-Focused Guidance',
];

export function About() {
  return (
    <section id="about" className="section-spacing bg-[#EDE8DF]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Asymmetric Architectural Photography */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16" data-aos="fade-right">
            <div className="w-[88%] sm:w-[82%] aspect-[4/5] rounded-[6px] overflow-hidden border border-[#DCD6CB] bg-[#FFFFFF]">
              <ImageWithFallback
                src="/assets/images/interiors/about-main.jpg"
                alt="Illustrative sunlit residential interior featuring natural textures and open architectural proportions"
                className="h-full w-full object-cover"
                aspectLabel="Architectural Interior"
              />
            </div>

            <div className="absolute right-0 bottom-0 w-[52%] sm:w-[46%] aspect-[4/5] rounded-[6px] overflow-hidden border-4 border-[#EDE8DF] shadow-xl bg-[#FFFFFF]">
              <ImageWithFallback
                src="/assets/images/architecture/about-facade.jpg"
                alt="Illustrative contemporary architectural facade detail in stone and glass"
                className="h-full w-full object-cover"
                aspectLabel="Contemporary Facade"
              />
            </div>

            <p className="mt-4 max-w-[75%] text-[12px] leading-relaxed text-[#626C75]">
              Illustrative architecture — natural light, material warmth and enduring proportions.
            </p>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6" data-aos="fade-left">
            <SectionHeading
              eyebrow="THE PHILOSOPHY BEHIND LEO"
              title={
                <>
                  Real Estate Is More Than Property.
                  <br />
                  It Is Possibility.
                </>
              }
            />

            <div className="mt-6 space-y-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#20282F]">
              <p>
                At LEO Properties, we believe finding the right property begins with understanding
                how people want to live, work and grow.
              </p>
              <p>
                Our approach brings together thoughtful property selection, location understanding,
                transparent communication and personalised guidance.
              </p>
              <p className="text-[#626C75]">
                Whether you are exploring your first home, considering a premium residence,
                searching for commercial space or evaluating long-term property opportunities, our
                philosophy is centred around clarity and confidence.
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 border-t border-[#DCD6CB]">
              {BRAND_PRINCIPLES.map((principle) => (
                <li key={principle} className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#101D2C]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border border-[#987342]/40 bg-[#F8F5EF] text-[#987342]">
                    <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <PrimaryButton href="#services" variant="primary">
                Discover Our Services
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
