import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';

export function MobileMenu({ isOpen, onClose, activeSection, returnFocusRef }) {
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnFocusRef?.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 bg-[#F8F5EF] flex flex-col overflow-y-auto"
    >
      <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#DCD6CB]">
        <BrandLogo variant="light" size="mobile" onClick={onClose} />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center h-[44px] w-[44px] rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#101D2C] hover:border-[#101D2C] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 px-6 sm:px-8 py-8 flex flex-col justify-between gap-8">
        <nav aria-label="Mobile primary navigation">
          <ul className="space-y-1">
            {BRAND_CONFIG.navigation.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center justify-between py-3.5 border-b border-[#DCD6CB]/70 font-editorial text-[1.75rem] leading-tight transition-colors ${
                      isActive ? 'text-[#101D2C] font-semibold' : 'text-[#20282F] hover:text-[#987342]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs font-medium tracking-[0.16em] text-[#987342]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-6">
          <div className="border-t border-[#DCD6CB] pt-6 space-y-3 text-[13.5px] text-[#626C75]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#987342]">
              Sample Contact Details (Demo)
            </p>
            <div className="flex items-center gap-2.5 text-[#20282F]">
              <MapPin className="h-4 w-4 text-[#987342] stroke-[1.6] shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.location}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#20282F]">
              <Phone className="h-4 w-4 text-[#987342] stroke-[1.6] shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#20282F]">
              <Mail className="h-4 w-4 text-[#987342] stroke-[1.6] shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.email}</span>
            </div>
          </div>

          <a
            href="#consultation"
            onClick={onClose}
            className="flex items-center justify-center gap-2.5 w-full min-h-[48px] px-6 py-3.5 rounded-[4px] bg-[#101D2C] text-[#FFFFFF] text-[14px] font-semibold tracking-[0.04em] hover:bg-[#08131F] transition-colors"
          >
            <span>Schedule a Visit</span>
            <ArrowUpRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
