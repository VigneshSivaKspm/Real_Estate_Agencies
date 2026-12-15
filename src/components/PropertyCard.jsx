import React from 'react';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Compass,
  BriefcaseBusiness,
  CarFront,
  Trees,
  ArrowUpRight,
} from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

function renderSpecs(property) {
  const specs = [];

  if (property.bedrooms !== undefined) {
    specs.push({
      icon: BedDouble,
      label: `${property.bedrooms} Beds`,
    });
  }
  if (property.bathrooms !== undefined) {
    specs.push({
      icon: Bath,
      label: `${property.bathrooms} Baths`,
    });
  }
  if (property.builtUpArea) {
    specs.push({
      icon: Maximize,
      label: property.builtUpArea,
    });
  }
  if (property.plotArea) {
    specs.push({
      icon: Maximize,
      label: property.plotArea,
    });
  }
  if (property.landArea) {
    specs.push({
      icon: Trees,
      label: property.landArea,
    });
  }
  if (property.orientation) {
    specs.push({
      icon: Compass,
      label: property.orientation,
    });
  }
  if (property.usage) {
    specs.push({
      icon: BriefcaseBusiness,
      label: property.usage,
    });
  }
  if (property.parking) {
    specs.push({
      icon: CarFront,
      label: property.parking,
    });
  }

  return specs;
}

export function PropertyCard({ property, onExplore, isFeaturedLead = false, aosDelay = 0 }) {
  const specs = renderSpecs(property);

  if (isFeaturedLead) {
    return (
      <article
        data-aos="fade-up"
        data-aos-delay={aosDelay}
        className="group grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#DCD6CB] rounded-[6px] overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(16,29,44,0.08)]"
      >
        <div className="lg:col-span-7 relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[440px] bg-[#EDE8DF]">
          <ImageWithFallback
            src={property.image}
            alt={property.imageAlt}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            aspectLabel={property.name}
          />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-[3px] bg-[#101D2C]/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E4D3B3]">
            <span>{property.category}</span>
          </div>
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-[3px] bg-[#F8F5EF]/95 px-3 py-1 text-[11px] font-semibold text-[#39775A] border border-[#DCD6CB]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#39775A]" aria-hidden="true" />
            <span>{property.status}</span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#987342]">
              <span>Signature Showcase</span>
              <span>Sample Listing</span>
            </div>

            <h3 className="mt-3 text-property-title lg:text-[2.25rem] text-[#101D2C]">
              {property.name}
            </h3>

            <p className="mt-2.5 flex items-center gap-2 text-[14px] text-[#626C75]">
              <MapPin className="h-4 w-4 shrink-0 text-[#987342] stroke-[1.6]" aria-hidden="true" />
              <span>{property.location}</span>
            </p>

            <p className="mt-5 text-[15px] leading-[1.7] text-[#20282F]">
              {property.description}
            </p>

            <div className="mt-6 pt-5 border-t border-[#DCD6CB] flex flex-wrap gap-x-6 gap-y-3">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div key={spec.label} className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#20282F]">
                    <Icon className="h-4 w-4 text-[#987342] stroke-[1.6]" aria-hidden="true" />
                    <span>{spec.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#DCD6CB] flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#626C75]">
                Indicative Sample Price
              </span>
              <span className="font-editorial text-[1.75rem] font-semibold text-[#101D2C]">
                {property.priceFormatted}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onExplore(property)}
              className="group/btn inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-[4px] bg-[#101D2C] text-[#FFFFFF] text-[13.5px] font-semibold tracking-[0.03em] hover:bg-[#08131F] transition-colors cursor-pointer"
            >
              <span>Explore Property</span>
              <ArrowUpRight
                className="h-4 w-4 stroke-[1.6] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className="group flex flex-col bg-[#FFFFFF] border border-[#DCD6CB] rounded-[6px] overflow-hidden transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(16,29,44,0.07)]"
    >
      <div className="relative overflow-hidden aspect-[4/3] bg-[#EDE8DF]">
        <ImageWithFallback
          src={property.image}
          alt={property.imageAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          aspectLabel={property.name}
        />
        <div className="absolute top-3.5 left-3.5 rounded-[3px] bg-[#101D2C]/88 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E4D3B3]">
          {property.category}
        </div>
        <div className="absolute bottom-3 left-3.5 rounded-[3px] bg-[#F8F5EF]/95 px-2.5 py-1 text-[11px] font-semibold text-[#39775A] border border-[#DCD6CB]">
          {property.status}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-property-title text-[#101D2C]">{property.name}</h3>
          </div>

          <p className="mt-2 flex items-center gap-1.5 text-[13.5px] text-[#626C75]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#987342] stroke-[1.6]" aria-hidden="true" />
            <span>{property.location}</span>
          </p>

          <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#626C75]">
            {property.description}
          </p>

          <div className="mt-5 pt-4 border-t border-[#DCD6CB]/80 flex flex-wrap gap-x-4 gap-y-2">
            {specs.map((spec) => {
              const Icon = spec.icon;
              return (
                <div key={spec.label} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#20282F]">
                  <Icon className="h-3.5 w-3.5 text-[#987342] stroke-[1.6]" aria-hidden="true" />
                  <span>{spec.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#DCD6CB] flex items-center justify-between gap-3">
          <div>
            <span className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#626C75]">
              Sample Price
            </span>
            <span className="font-editorial text-[1.45rem] font-semibold text-[#101D2C]">
              {property.priceFormatted}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onExplore(property)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-[4px] border border-[#101D2C] text-[13px] font-semibold text-[#101D2C] hover:bg-[#101D2C] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <span>Explore Property</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
