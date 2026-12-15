import React from 'react';
import { LOCATIONS } from '../data/locations';
import { SectionHeading } from '../components/SectionHeading';
import { LocationCard } from '../components/LocationCard';

export function Locations({ onSelectLocation }) {
  const [leadLocation, ...otherLocations] = LOCATIONS;

  return (
    <section id="locations" className="section-spacing bg-[#101D2C] text-[#F8F5EF]">
      <div className="container-editorial">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="dark"
            eyebrow="TAMIL NADU CORRIDORS"
            title={
              <>
                Great Places.
                <br />
                Greater Possibilities.
              </>
            }
            description="Explore the distinct lifestyle, connectivity and property opportunities represented by our sample regional collections."
          />

          <p className="text-[12.5px] text-[#E4D3B3]/80 max-w-xs">
            Select a city to filter the demonstration property collection below.
          </p>
        </div>

        {/* Desktop Asymmetric Horizontal Showcase */}
        <div
          data-aos="fade-up"
          className="mt-12 hidden lg:grid grid-cols-12 gap-5"
        >
          <div className="col-span-5">
            <LocationCard
              location={leadLocation}
              isLead={true}
              onSelect={onSelectLocation}
              className="w-full h-[540px]"
            />
          </div>

          <div className="col-span-7 grid grid-cols-3 gap-5">
            {otherLocations.map((loc, idx) => (
              <LocationCard
                key={loc.id}
                location={loc}
                onSelect={onSelectLocation}
                className={`w-full h-[260px] ${idx === 4 ? 'col-span-2' : 'col-span-1'}`}
              />
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Touch-Friendly Scroll-Snap Gallery */}
        <div
          data-aos="fade-up"
          className="mt-10 lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5 sm:-mx-8 sm:px-8"
          aria-label="Regional location showcase carousel"
        >
          {LOCATIONS.map((loc) => (
            <LocationCard
              key={loc.id}
              location={loc}
              onSelect={onSelectLocation}
              className="snap-start shrink-0 w-[78vw] sm:w-[46vw] h-[360px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
