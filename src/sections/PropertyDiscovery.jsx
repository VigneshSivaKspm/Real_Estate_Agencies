import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { DemoNotice } from '../components/DemoNotice';

export function PropertyDiscovery({
  selectedCategory,
  onCategoryChange,
  selectedLocation,
  onLocationChange,
  selectedBudget,
  onBudgetChange,
  onDiscover,
  onReset,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onDiscover();
  };

  return (
    <section
      aria-label="Property discovery interface"
      className="relative z-20 -mt-14 sm:-mt-20 pb-8 sm:pb-12"
    >
      <div className="container-editorial">
        <div
          data-aos="fade-up"
          className="bg-[#FFFFFF] border border-[#DCD6CB] rounded-[6px] shadow-[0_24px_60px_rgba(16,29,44,0.1)] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#DCD6CB]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#987342]">
                Curated Discovery
              </span>
              <h2 className="mt-1 font-editorial text-[1.75rem] sm:text-[2.15rem] font-semibold text-[#101D2C] leading-tight">
                Your Next Chapter Starts Here.
              </h2>
            </div>

            <DemoNotice message={BRAND_CONFIG.demonstration.discoveryNotice} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
          >
            <div className="lg:col-span-3">
              <label
                htmlFor="discovery-category"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#626C75] mb-2"
              >
                Property Category
              </label>
              <select
                id="discovery-category"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#F8F5EF] text-[14px] font-medium text-[#101D2C] focus:border-[#101D2C] cursor-pointer"
              >
                {BRAND_CONFIG.propertyCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="discovery-location"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#626C75] mb-2"
              >
                Preferred Location
              </label>
              <select
                id="discovery-location"
                value={selectedLocation}
                onChange={(e) => onLocationChange(e.target.value)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#F8F5EF] text-[14px] font-medium text-[#101D2C] focus:border-[#101D2C] cursor-pointer"
              >
                {BRAND_CONFIG.preferredLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="discovery-budget"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#626C75] mb-2"
              >
                Budget Range
              </label>
              <select
                id="discovery-budget"
                value={selectedBudget}
                onChange={(e) => onBudgetChange(e.target.value)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-[4px] border border-[#DCD6CB] bg-[#F8F5EF] text-[14px] font-medium text-[#101D2C] focus:border-[#101D2C] cursor-pointer"
              >
                {BRAND_CONFIG.budgetRanges.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3 flex items-center gap-2.5">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-[4px] bg-[#101D2C] text-[#FFFFFF] text-[13.5px] font-semibold tracking-[0.04em] hover:bg-[#08131F] transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                <span>Discover Properties</span>
              </button>

              <button
                type="button"
                onClick={onReset}
                aria-label="Reset property discovery filters"
                title="Reset filters"
                className="inline-flex items-center justify-center h-[48px] w-[48px] shrink-0 rounded-[4px] border border-[#DCD6CB] bg-[#F8F5EF] text-[#20282F] hover:border-[#101D2C] hover:text-[#101D2C] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
