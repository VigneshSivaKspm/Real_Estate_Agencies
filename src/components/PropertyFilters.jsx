import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function PropertyFilters({ activeTab, onSelectTab }) {
  return (
    <div
      role="tablist"
      aria-label="Filter demonstration properties by category"
      className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#DCD6CB] pb-4"
    >
      {BRAND_CONFIG.propertyTabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectTab(tab.id)}
            className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-[4px] text-[13px] font-semibold tracking-[0.03em] transition-all duration-200 cursor-pointer border ${
              isActive
                ? 'bg-[#101D2C] text-[#FFFFFF] border-[#101D2C]'
                : 'bg-transparent text-[#20282F] border-[#DCD6CB] hover:border-[#101D2C] hover:text-[#101D2C]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
