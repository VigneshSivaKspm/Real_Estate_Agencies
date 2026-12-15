import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { DeveloperCredit } from './DeveloperCredit';

function LegalDemoModal({ title, content, onClose }) {
  const closeRef = useRef(null);
  const prevFocusRef = useRef(null);

  useEffect(() => {
    if (!title) return undefined;
    prevFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => closeRef.current?.focus(), 20);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      prevFocusRef.current?.focus?.();
    };
  }, [title, onClose]);

  if (!title) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08131F]/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-demo-title"
        className="w-full max-w-lg rounded-[6px] border border-[#DCD6CB] bg-[#F8F5EF] p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DCD6CB] pb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#987342]">
              Demonstration Notice
            </span>
            <h3 id="legal-demo-title" className="mt-1 font-editorial text-[1.75rem] font-semibold text-[#101D2C]">
              {title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close notice dialog"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[#DCD6CB] text-[#101D2C] hover:border-[#101D2C] cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-[14.5px] leading-[1.75] text-[#20282F]">{content}</p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-[4px] bg-[#101D2C] text-[#FFFFFF] text-[13.5px] font-semibold hover:bg-[#08131F] cursor-pointer"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}

export function Footer({ onSelectCollection }) {
  const [legalDialog, setLegalDialog] = useState(null);
  const currentYear = new Date().getFullYear();

  const collectionLinks = [
    { label: 'Luxury Villas', filterTab: 'Villas' },
    { label: 'Premium Apartments', filterTab: 'Apartments' },
    { label: 'Residential Plots', filterTab: 'Plots' },
    { label: 'Commercial Spaces', filterTab: 'Commercial' },
    { label: 'Farmhouses', filterTab: 'Farmhouses' },
    { label: 'Investment Properties', filterTab: 'All Properties' },
  ];

  return (
    <footer className="bg-[#101D2C] text-[#F8F5EF]" data-aos="fade-in">
      <div className="container-editorial pt-16 sm:pt-20 pb-12">
        {/* Top Editorial Brand Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DCD6CB]/15 items-end">
          <div className="lg:col-span-7 space-y-5">
            <BrandLogo variant="dark" showTagline={true} size="desktop" />
            <p className="font-editorial text-[1.65rem] sm:text-[2.15rem] leading-[1.2] text-[#F8F5EF] max-w-2xl">
              {BRAND_CONFIG.tagline}
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.75] text-[#DCD6CB]">
              A premium real estate demonstration experience built around thoughtful property
              discovery, architectural excellence and informed decisions.
            </p>
          </div>
        </div>

        {/* Structured Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-b border-[#DCD6CB]/15">
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {BRAND_CONFIG.footerNavigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14px] text-[#DCD6CB] hover:text-[#F8F5EF] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
              Property Collections
            </h3>
            <ul className="mt-5 space-y-3">
              {collectionLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href="#properties"
                    onClick={() => onSelectCollection?.(item.filterTab)}
                    className="text-[14px] text-[#DCD6CB] hover:text-[#F8F5EF] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
              Sample Contact &amp; Hours
            </h3>
            <ul className="mt-5 space-y-3.5 text-[14px] text-[#DCD6CB]">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C5A46D] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C5A46D] stroke-[1.6] shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#C5A46D] stroke-[1.6] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="hover:text-[#F8F5EF] transition-colors"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#C5A46D] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {BRAND_CONFIG.contact.hours} · {BRAND_CONFIG.contact.sundayHours}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3" aria-label="Illustrative social links">
              {[
                { label: 'Instagram (Demo)', Icon: Instagram },
                { label: 'Facebook (Demo)', Icon: Facebook },
                { label: 'LinkedIn (Demo)', Icon: Linkedin },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  title="Demonstration social icon"
                  className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[#DCD6CB]/25 text-[#DCD6CB] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
                >
                  <Icon className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mandatory Demonstration Notice */}
        <div className="py-6 border-b border-[#DCD6CB]/15">
          <p className="text-[12.5px] leading-[1.7] text-[#DCD6CB]/85">
            {BRAND_CONFIG.demonstration.footerNotice}
          </p>
        </div>

        {/* Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-[#DCD6CB]/80">
          <p>© {currentYear} {BRAND_CONFIG.businessName}. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() =>
                setLegalDialog({
                  title: 'Privacy Policy — Demo',
                  content:
                    'LEO Properties is a static frontend demonstration website. No personal information is collected, transmitted, stored in browser storage, or shared with third parties. All form fields for personal details are non-functional visual placeholders.',
                })
              }
              className="hover:text-[#F8F5EF] underline underline-offset-4 decoration-[#C5A46D]/60 cursor-pointer"
            >
              Privacy Policy — Demo
            </button>
            <button
              type="button"
              onClick={() =>
                setLegalDialog({
                  title: 'Terms & Conditions — Demo',
                  content:
                    'All property titles, locations, indicative prices, specifications, statistics, and client experiences displayed on LEO Properties are fictional examples created exclusively for portfolio and UI/UX demonstration purposes. No real property transactions, reservations, or advisory engagements are conducted.',
                })
              }
              className="hover:text-[#F8F5EF] underline underline-offset-4 decoration-[#C5A46D]/60 cursor-pointer"
            >
              Terms &amp; Conditions — Demo
            </button>
            <span className="text-[#C5A46D] font-medium">Demonstration Website</span>
          </div>
        </div>
      </div>

      {/* Mandatory Legendary One Attribution */}
      <DeveloperCredit />

      <LegalDemoModal
        title={legalDialog?.title}
        content={legalDialog?.content}
        onClose={() => setLegalDialog(null)}
      />
    </footer>
  );
}
