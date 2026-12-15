import React, { useEffect, useRef } from 'react';
import {
  X,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Compass,
  BriefcaseBusiness,
  CarFront,
  Trees,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { DemoNotice } from './DemoNotice';

export function PropertyDialog({ property, onClose, onPreviewVisit }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!property) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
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
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [property, onClose]);

  if (!property) return null;

  const specRows = [
    property.bedrooms !== undefined && { icon: BedDouble, label: 'Bedrooms', value: `${property.bedrooms}` },
    property.bathrooms !== undefined && { icon: Bath, label: 'Bathrooms', value: `${property.bathrooms}` },
    property.builtUpArea && { icon: Maximize, label: 'Built-up Area', value: property.builtUpArea },
    property.plotArea && { icon: Maximize, label: 'Plot Area', value: property.plotArea },
    property.landArea && { icon: Trees, label: 'Land Area', value: property.landArea },
    property.orientation && { icon: Compass, label: 'Orientation', value: property.orientation },
    property.usage && { icon: BriefcaseBusiness, label: 'Usage', value: property.usage },
    property.parking && { icon: CarFront, label: 'Parking', value: property.parking },
  ].filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08131F]/80 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-dialog-title"
        className="relative w-full max-w-4xl bg-[#F8F5EF] border border-[#DCD6CB] rounded-[6px] overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col"
      >
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 bg-[#101D2C] text-[#F8F5EF] border-b border-[#DCD6CB]/15">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
              {property.category}
            </span>
            <span className="text-[#DCD6CB]/40" aria-hidden="true">|</span>
            <span className="truncate text-[12px] text-[#E4D3B3]">Fictional Demonstration Listing</span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close property preview dialog"
            className="inline-flex items-center justify-center h-[44px] w-[44px] rounded-[4px] border border-[#DCD6CB]/25 text-[#F8F5EF] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 aspect-[4/3] rounded-[4px] overflow-hidden border border-[#DCD6CB] bg-[#EDE8DF]">
              <ImageWithFallback
                src={property.image}
                alt={property.imageAlt}
                loading="eager"
                className="h-full w-full object-cover"
                aspectLabel={property.name}
              />
            </div>

            <div className="md:col-span-6 flex flex-col justify-between space-y-4">
              <div>
                <span className="inline-block rounded-[3px] border border-[#39775A]/30 bg-[#39775A]/10 px-2.5 py-1 text-[11px] font-semibold text-[#39775A]">
                  {property.status}
                </span>

                <h3 id="property-dialog-title" className="mt-3 text-secondary-heading text-[#101D2C]">
                  {property.name}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-[14px] text-[#626C75]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#987342] stroke-[1.6]" aria-hidden="true" />
                  <span>{property.location}</span>
                </p>

                <div className="mt-4 pt-4 border-t border-[#DCD6CB]">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#626C75]">
                    Indicative Sample Price
                  </span>
                  <span className="font-editorial text-[2rem] font-semibold text-[#101D2C]">
                    {property.priceFormatted}
                  </span>
                </div>
              </div>

              <p className="text-[14.5px] leading-[1.7] text-[#20282F]">
                {property.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
            {specRows.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  className="rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] p-3.5"
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#626C75]">
                    <Icon className="h-3.5 w-3.5 text-[#987342] stroke-[1.6]" aria-hidden="true" />
                    <span>{row.label}</span>
                  </div>
                  <p className="mt-1.5 text-[14.5px] font-semibold text-[#101D2C]">{row.value}</p>
                </div>
              );
            })}
          </div>

          <div className="border-t border-[#DCD6CB] pt-5">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#987342]">
              Illustrative Features &amp; Amenities
            </h4>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {property.amenities.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[14px] text-[#20282F]">
                  <Check className="h-4 w-4 shrink-0 text-[#39775A] stroke-[1.75]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <DemoNotice
            message="Fictional demonstration listing only. Property photography, specifications, pricing and amenities are illustrative examples and do not represent a real property offer."
            className="w-full"
          />

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#DCD6CB]">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] px-5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[13.5px] font-semibold text-[#20282F] hover:border-[#101D2C] transition-colors cursor-pointer"
            >
              Close Preview
            </button>
            <button
              type="button"
              onClick={() => onPreviewVisit(property)}
              className="group inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-[4px] bg-[#101D2C] text-[#FFFFFF] text-[13.5px] font-semibold tracking-[0.03em] hover:bg-[#08131F] transition-colors cursor-pointer"
            >
              <span>Preview Site Visit Enquiry</span>
              <ArrowUpRight
                className="h-4 w-4 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
