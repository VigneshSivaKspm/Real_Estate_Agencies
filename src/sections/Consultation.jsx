import React, { useState } from 'react';
import { Check, Info, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';

const SUPPORTING_POINTS = [
  'Personalised Property Discovery',
  'Location-Based Recommendations',
  'Property Tour Planning',
  'Residential and Commercial Guidance',
];

export function Consultation() {
  const [propertyInterest, setPropertyInterest] = useState('Luxury Villas');
  const [preferredLocation, setPreferredLocation] = useState('Coimbatore');
  const [indicativeBudget, setIndicativeBudget] = useState('₹1 Crore – ₹2 Crores');
  const [visitWindow, setVisitWindow] = useState('Weekend Morning (Illustrative)');
  const [demoSubmittedMessage, setDemoSubmittedMessage] = useState('');

  const handlePreviewSubmit = (event) => {
    event.preventDefault();
    setDemoSubmittedMessage(BRAND_CONFIG.demonstration.consultationSubmitMessage);
  };

  return (
    <section
      id="consultation"
      className="relative section-spacing bg-[#08131F] text-[#F8F5EF] overflow-hidden"
    >
      {/* Background Villa Photography + Deep Navy Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/assets/images/hero/consultation-villa.jpg"
          alt="Illustrative contemporary evening villa terrace overlooking reflection pool"
          className="h-full w-full object-cover"
          aspectLabel="Consultation Background"
        />
        <div
          className="absolute inset-0 bg-[#08131F]/88"
          aria-hidden="true"
        />
      </div>

      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Consultation Pitch */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <SectionHeading
              theme="dark"
              eyebrow="YOUR NEXT CHAPTER"
              title="Let's Find Something Exceptional."
              description="Preview a personalised property consultation experience designed around your requirements, lifestyle and future aspirations."
            />

            <ul className="mt-8 space-y-3.5 pt-6 border-t border-[#DCD6CB]/15">
              {SUPPORTING_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3 text-[15px] text-[#F8F5EF]">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border border-[#C5A46D]/50 bg-[#101D2C] text-[#C5A46D]">
                    <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Ivory Consultation Demonstration Interface */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="bg-[#F8F5EF] text-[#20282F] border border-[#DCD6CB] rounded-[6px] p-6 sm:p-8 lg:p-10 shadow-2xl">
              <div className="border-b border-[#DCD6CB] pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#987342]">
                  Consultation Preview
                </span>
                <h3 className="mt-1 font-editorial text-[1.85rem] sm:text-[2.15rem] font-semibold text-[#101D2C]">
                  Request a Private Consultation
                </h3>
                <div className="mt-3">
                  <DemoNotice
                    message={BRAND_CONFIG.demonstration.consultationNotice}
                    className="w-full"
                  />
                </div>
              </div>

              <form onSubmit={handlePreviewSubmit} className="mt-6 space-y-4">
                {/* Disabled / Read-only visual placeholder fields for personal data */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-full-name"
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                    >
                      Full Name (Disabled Demo Field)
                    </label>
                    <input
                      id="demo-full-name"
                      type="text"
                      disabled
                      readOnly
                      value="Sample Visitor Name"
                      aria-describedby="demo-privacy-note"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#EDE8DF]/70 text-[14px] text-[#626C75] cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-mobile"
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                    >
                      Mobile Number (Disabled Demo Field)
                    </label>
                    <input
                      id="demo-mobile"
                      type="text"
                      disabled
                      readOnly
                      value="+91 XXXXX XXXXX"
                      aria-describedby="demo-privacy-note"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#EDE8DF]/70 text-[14px] text-[#626C75] cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                  >
                    Email Address (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-email"
                    type="text"
                    disabled
                    readOnly
                    value="visitor@example.invalid"
                    aria-describedby="demo-privacy-note"
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#EDE8DF]/70 text-[14px] text-[#626C75] cursor-not-allowed"
                  />
                </div>

                {/* Static Sample Preference Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-interest"
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                    >
                      Property Interest
                    </label>
                    <select
                      id="demo-interest"
                      value={propertyInterest}
                      onChange={(e) => {
                        setPropertyInterest(e.target.value);
                        setDemoSubmittedMessage('');
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[14px] text-[#101D2C] cursor-pointer"
                    >
                      {BRAND_CONFIG.propertyCategories
                        .filter((c) => c !== 'All Properties')
                        .map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-location"
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                    >
                      Preferred Location
                    </label>
                    <select
                      id="demo-location"
                      value={preferredLocation}
                      onChange={(e) => {
                        setPreferredLocation(e.target.value);
                        setDemoSubmittedMessage('');
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[14px] text-[#101D2C] cursor-pointer"
                    >
                      {BRAND_CONFIG.preferredLocations
                        .filter((l) => l !== 'All Locations')
                        .map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-budget"
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                    >
                      Indicative Budget
                    </label>
                    <select
                      id="demo-budget"
                      value={indicativeBudget}
                      onChange={(e) => {
                        setIndicativeBudget(e.target.value);
                        setDemoSubmittedMessage('');
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[14px] text-[#101D2C] cursor-pointer"
                    >
                      {BRAND_CONFIG.budgetRanges
                        .filter((b) => b.id !== 'any')
                        .map((b) => (
                          <option key={b.id} value={b.label}>
                            {b.label}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-visit-date"
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                    >
                      Preferred Site Visit Date
                    </label>
                    <select
                      id="demo-visit-date"
                      value={visitWindow}
                      onChange={(e) => {
                        setVisitWindow(e.target.value);
                        setDemoSubmittedMessage('');
                      }}
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[14px] text-[#101D2C] cursor-pointer"
                    >
                      <option value="Weekend Morning (Illustrative)">Weekend Morning (Illustrative)</option>
                      <option value="Weekday Afternoon (Illustrative)">Weekday Afternoon (Illustrative)</option>
                      <option value="Virtual Walkthrough Preview">Virtual Walkthrough Preview</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-requirements"
                    className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75] mb-1.5"
                  >
                    Additional Requirements (Disabled Demo Field)
                  </label>
                  <textarea
                    id="demo-requirements"
                    rows={2}
                    disabled
                    readOnly
                    value="Illustrative notes placeholder — personal data entry is disabled in this demonstration."
                    aria-describedby="demo-privacy-note"
                    className="w-full px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#EDE8DF]/70 text-[13.5px] text-[#626C75] cursor-not-allowed resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-[4px] bg-[#101D2C] text-[#FFFFFF] text-[13.5px] font-semibold tracking-[0.04em] hover:bg-[#08131F] transition-colors cursor-pointer"
                  >
                    <span>Preview Consultation</span>
                    <ArrowUpRight
                      className="h-4 w-4 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <p id="demo-privacy-note" className="text-[12px] text-[#626C75]">
                    {BRAND_CONFIG.demonstration.consultationNotice}
                  </p>
                </div>

                {demoSubmittedMessage && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 flex items-start gap-3 rounded-[4px] border border-[#987342]/50 bg-[#FFFFFF] p-4 text-[13.5px] leading-relaxed text-[#101D2C]"
                  >
                    <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#987342] stroke-[1.75]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">{demoSubmittedMessage}</p>
                      <p className="mt-1 text-[12.5px] text-[#626C75]">
                        Selected preview configuration: {propertyInterest} in {preferredLocation} ({indicativeBudget} · {visitWindow}).
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
