import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function UtilityBar() {
  return (
    <div className="bg-[#101D2C] text-[#E4D3B3] border-b border-[#DCD6CB]/15 text-[11.5px] sm:text-[12px]">
      <div className="container-editorial py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A46D] stroke-[1.6]" aria-hidden="true" />
          <span className="truncate font-medium tracking-[0.02em] text-[#F8F5EF]/90">
            Discover Exceptional Properties Across Tamil Nadu
          </span>
        </div>

        <div className="hidden md:flex items-center gap-4 shrink-0 text-[#DCD6CB]">
          <span className="inline-flex items-center gap-1.5" title={BRAND_CONFIG.contact.placeholderNotice}>
            <Phone className="h-3 w-3 text-[#C5A46D] stroke-[1.6]" aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.phone}</span>
            <span className="text-[10px] uppercase tracking-[0.1em] text-[#C5A46D]/90">(Sample)</span>
          </span>

          <span className="h-3 w-[1px] bg-[#DCD6CB]/25" aria-hidden="true" />

          <a
            href={`mailto:${BRAND_CONFIG.contact.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#F8F5EF] transition-colors"
            title={BRAND_CONFIG.contact.placeholderNotice}
          >
            <Mail className="h-3 w-3 text-[#C5A46D] stroke-[1.6]" aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.email}</span>
          </a>

          <span className="h-3 w-[1px] bg-[#DCD6CB]/25" aria-hidden="true" />

          <div className="flex items-center gap-2.5" aria-label="Demonstration social channels">
            <a
              href="#contact"
              aria-label="Instagram demonstration showcase"
              title="Demonstration social link"
              className="text-[#DCD6CB] hover:text-[#C5A46D] transition-colors p-0.5"
            >
              <Instagram className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Facebook demonstration showcase"
              title="Demonstration social link"
              className="text-[#DCD6CB] hover:text-[#C5A46D] transition-colors p-0.5"
            >
              <Facebook className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
