import React from 'react';
import { FAQS } from '../data/faqs';
import { SectionHeading } from '../components/SectionHeading';
import { FAQAccordion } from '../components/FAQAccordion';

export function FAQ() {
  return (
    <section id="faq" className="section-spacing bg-[#FFFFFF]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column Intro & CSS Architectural Line Illustration */}
          <div className="lg:col-span-5 lg:sticky lg:top-28" data-aos="fade-up">
            <SectionHeading
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Questions Worth Asking."
              description="Helpful information for understanding the property discovery process before taking your next step."
            />

            {/* CSS Architectural Line Elevation Illustration */}
            <div
              className="mt-10 rounded-[6px] border border-[#DCD6CB] bg-[#F8F5EF] p-6 sm:p-8"
              aria-hidden="true"
            >
              <div className="relative h-44 flex items-end justify-between gap-2 border-b border-[#101D2C]/30 pb-0">
                <div className="w-[22%] h-[58%] border border-b-0 border-[#101D2C]/35 bg-[#EDE8DF]/70 relative">
                  <span className="absolute top-3 left-2 right-2 h-[1px] bg-[#987342]/50" />
                  <span className="absolute top-7 left-2 right-2 h-[1px] bg-[#987342]/30" />
                </div>
                <div className="w-[34%] h-[92%] border border-b-0 border-[#101D2C]/50 bg-[#FFFFFF] relative">
                  <span className="absolute inset-x-3 top-3 bottom-3 border border-[#DCD6CB]" />
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 h-4 w-[1px] bg-[#987342]" />
                </div>
                <div className="w-[28%] h-[72%] border border-b-0 border-[#101D2C]/40 bg-[#EDE8DF]/50 relative">
                  <span className="absolute inset-x-3 top-4 h-12 border border-[#987342]/35" />
                </div>
                <div className="w-[14%] h-[42%] border border-b-0 border-[#987342]/45 bg-[#F8F5EF]" />
              </div>
              <div className="mt-3 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#987342]">
                <span>Architectural Elevation Study</span>
                <span>Scale 1:100 — Demo</span>
              </div>
            </div>
          </div>

          {/* Right Column Accessible Accordion */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="80">
            <FAQAccordion faqs={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
