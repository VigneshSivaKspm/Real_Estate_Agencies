import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function Contact() {
  return (
    <section id="contact" className="section-spacing bg-[#F8F5EF]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Contact Information */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="CONTACT SHOWCASE"
              title="Let's Talk About Your Next Space."
              description="Connect with our demonstration contact overview. All contact details shown below are illustrative placeholders."
            />

            <div className="mt-8 space-y-6 border-t border-[#DCD6CB] pt-7">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#987342]">
                  <MapPin className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#626C75]">
                    Sample Office Location
                  </p>
                  <p className="mt-1 text-[16px] font-semibold text-[#101D2C]">
                    {BRAND_CONFIG.contact.location}
                  </p>
                  <p className="mt-0.5 text-[13.5px] text-[#626C75]">
                    {BRAND_CONFIG.contact.addressNote}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#987342]">
                    <Phone className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#626C75]">
                      Phone (Placeholder)
                    </p>
                    <p className="mt-1 text-[15.5px] font-semibold text-[#101D2C]">
                      {BRAND_CONFIG.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#987342]">
                    <Mail className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#626C75]">
                      Email (Placeholder)
                    </p>
                    <a
                      href={`mailto:${BRAND_CONFIG.contact.email}`}
                      className="mt-1 block truncate text-[15.5px] font-semibold text-[#101D2C] hover:text-[#987342] transition-colors"
                    >
                      {BRAND_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#987342]">
                  <Clock className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#626C75]">
                    Sample Business Hours
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-[#101D2C]">
                    {BRAND_CONFIG.contact.hours}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#626C75]">
                    {BRAND_CONFIG.contact.sundayHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCD6CB] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#626C75]">
                  Social (Demo)
                </span>
                {[
                  { label: 'Instagram demonstration icon', Icon: Instagram },
                  { label: 'Facebook demonstration icon', Icon: Facebook },
                  { label: 'LinkedIn demonstration icon', Icon: Linkedin },
                ].map(({ label, Icon }) => (
                  <span
                    key={label}
                    role="img"
                    aria-label={label}
                    title="Demonstration icon only — no live account linked"
                    className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#101D2C]"
                  >
                    <Icon className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                  </span>
                ))}
              </div>

              <DemoNotice message="Demonstration contact details only." />
            </div>
          </div>

          {/* Right Static CSS-Based Abstract Architectural Map Illustration */}
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="100">
            <div className="rounded-[6px] border border-[#DCD6CB] bg-[#FFFFFF] p-4 sm:p-5">
              <div
                className="relative h-[340px] sm:h-[400px] rounded-[4px] overflow-hidden bg-[#EDE8DF] border border-[#DCD6CB]"
                role="img"
                aria-label="Illustrative static architectural street grid preview for Coimbatore, Tamil Nadu"
              >
                {/* Architectural Grid Lines */}
                <div
                  className="absolute inset-0 opacity-50"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #DCD6CB 1px, transparent 1px), linear-gradient(to bottom, #DCD6CB 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                  }}
                />

                {/* Diagonal Avenue & Arterial Roads */}
                <div className="absolute inset-x-0 top-1/3 h-3 bg-[#F8F5EF] border-y border-[#DCD6CB] -rotate-3 scale-110" />
                <div className="absolute inset-y-0 left-1/3 w-3 bg-[#F8F5EF] border-x border-[#DCD6CB] rotate-6 scale-110" />
                <div className="absolute inset-x-0 bottom-1/4 h-2 bg-[#F8F5EF]/80 border-y border-[#DCD6CB] rotate-2 scale-110" />

                {/* Architectural Block Volumes */}
                <div className="absolute top-[14%] left-[12%] h-16 w-24 rounded-[2px] border border-[#DCD6CB] bg-[#F8F5EF]/80" />
                <div className="absolute top-[18%] right-[14%] h-20 w-28 rounded-[2px] border border-[#DCD6CB] bg-[#F8F5EF]/80" />
                <div className="absolute bottom-[16%] left-[18%] h-20 w-24 rounded-[2px] border border-[#DCD6CB] bg-[#F8F5EF]/80" />
                <div className="absolute bottom-[14%] right-[16%] h-16 w-32 rounded-[2px] border border-[#C5A46D]/40 bg-[#E4D3B3]/25" />

                {/* Illustrative Location Marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="h-12 w-12 rounded-full border border-[#C5A46D]/50 bg-[#101D2C]/10 flex items-center justify-center">
                    <span className="h-4 w-4 rounded-full bg-[#101D2C] border-2 border-[#C5A46D]" />
                  </span>
                  <div className="mt-2 rounded-[4px] border border-[#101D2C] bg-[#101D2C] px-4 py-2 text-center shadow-lg">
                    <p className="font-editorial text-[1.05rem] font-semibold text-[#F8F5EF] leading-none">
                      LEO Properties
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#E4D3B3]">
                      Coimbatore · Demo Preview
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[12px] text-[#626C75]">
                <span>Illustrative office location — map preview.</span>
                <span className="font-medium text-[#987342]">No live map API used</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
