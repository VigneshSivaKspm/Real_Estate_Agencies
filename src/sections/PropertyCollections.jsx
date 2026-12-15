import React from 'react';
import { COLLECTIONS } from '../data/collections';
import { SectionHeading } from '../components/SectionHeading';
import { CollectionTile } from '../components/CollectionTile';

export function PropertyCollections({ onSelectCollection }) {
  const [col01, col02, col03, col04, col05, col06] = COLLECTIONS;

  return (
    <section
      id="collections"
      className="section-spacing bg-[#FFFFFF] border-y border-[#DCD6CB]"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="PROPERTY COLLECTIONS"
          title="A Space for Every Ambition."
          description="From a home that reflects your lifestyle to a space that supports your next business milestone."
        />

        {/* Architectural Mosaic */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* 01 Large Vertical Villa Tile */}
          <div className="md:col-span-5">
            <CollectionTile
              collection={col01}
              onSelect={onSelectCollection}
              className="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[520px]"
              aosDelay={60}
            />
          </div>

          {/* 02 & 03 Stacked Landscape Tiles */}
          <div className="md:col-span-7 flex flex-col gap-5 sm:gap-6">
            <CollectionTile
              collection={col02}
              onSelect={onSelectCollection}
              className="aspect-[16/10] md:h-[250px] lg:h-[260px]"
              aosDelay={120}
            />
            <CollectionTile
              collection={col03}
              onSelect={onSelectCollection}
              className="aspect-[16/10] md:h-[250px] lg:h-[260px]"
              aosDelay={160}
            />
          </div>

          {/* 04, 05, 06 Three Differently Proportioned Collection Panels */}
          <div className="md:col-span-5">
            <CollectionTile
              collection={col04}
              onSelect={onSelectCollection}
              className="aspect-[4/3] md:h-[320px]"
              aosDelay={60}
            />
          </div>
          <div className="md:col-span-4">
            <CollectionTile
              collection={col05}
              onSelect={onSelectCollection}
              className="aspect-[4/3] md:h-[320px]"
              aosDelay={120}
            />
          </div>
          <div className="md:col-span-3">
            <CollectionTile
              collection={col06}
              onSelect={onSelectCollection}
              className="aspect-[4/3] md:h-[320px]"
              aosDelay={180}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
