import React from 'react';
import { RotateCcw } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { PropertyFilters } from '../components/PropertyFilters';
import { PropertyCard } from '../components/PropertyCard';
import { DemoNotice } from '../components/DemoNotice';

export function FeaturedProperties({
  properties,
  activeTab,
  onSelectTab,
  activeFiltersSummary,
  onResetFilters,
  onExploreProperty,
}) {
  const leadProperty = properties[0];
  const gridProperties = properties.slice(1);

  return (
    <section id="properties" className="section-spacing bg-[#F8F5EF]">
      <div className="container-editorial">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="THE LEO COLLECTION"
            title={
              <>
                Exceptional Properties.
                <br />
                Extraordinary Possibilities.
              </>
            }
            description="Explore a curated collection of spaces that balance architectural character, desirable locations and thoughtful functionality."
          />

          <div className="shrink-0">
            <PrimaryButton variant="secondary" onClick={onResetFilters}>
              View All Collections
            </PrimaryButton>
          </div>
        </div>

        <div className="mt-10 space-y-5">
          <PropertyFilters activeTab={activeTab} onSelectTab={onSelectTab} />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <DemoNotice message={BRAND_CONFIG.demonstration.propertiesNotice} />

            {activeFiltersSummary && (
              <div className="inline-flex items-center gap-3 text-[13px] text-[#20282F]">
                <span>{activeFiltersSummary}</span>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#987342] hover:text-[#101D2C] underline underline-offset-4 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {properties.length === 0 ? (
          <div className="mt-10 rounded-[6px] border border-[#DCD6CB] bg-[#FFFFFF] p-10 sm:p-14 text-center">
            <p className="font-editorial text-[1.75rem] font-semibold text-[#101D2C]">
              No sample properties match this selection. Explore another collection.
            </p>
            <p className="mt-2 text-[14.5px] text-[#626C75]">
              Adjust the category, location, or indicative budget range to view additional demonstration listings.
            </p>
            <div className="mt-6">
              <PrimaryButton variant="primary" onClick={onResetFilters} showIcon={false}>
                Reset Showcase Filters
              </PrimaryButton>
            </div>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {leadProperty && (
              <PropertyCard
                property={leadProperty}
                isFeaturedLead={true}
                onExplore={onExploreProperty}
                aosDelay={60}
              />
            )}

            {gridProperties.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {gridProperties.map((property, idx) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onExplore={onExploreProperty}
                    aosDelay={((idx % 3) + 1) * 60}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
