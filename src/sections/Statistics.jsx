import React from 'react';

const SAMPLE_STATS = [
  { figure: '15+', label: 'Years of Real Estate Expertise' },
  { figure: '850+', label: 'Property Transactions' },
  { figure: '120+', label: 'Curated Property Opportunities' },
  { figure: '98%', label: 'Client Satisfaction' },
];

export function Statistics() {
  return (
    <section
      aria-label="Illustrative performance overview"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8F5EF] border-b border-[#DCD6CB]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCD6CB]">
          {SAMPLE_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="py-6 sm:py-4 px-4 sm:px-6 lg:px-8 first:pl-0 last:pr-0 flex flex-col justify-between"
            >
              <span className="text-stat-number text-[#101D2C]">{stat.figure}</span>
              <span className="mt-3 text-[13.5px] sm:text-[14.5px] font-medium text-[#626C75] leading-snug max-w-[18ch]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[12px] font-medium tracking-[0.04em] text-[#626C75]">
          * Illustrative performance figures for demonstration purposes.
        </p>
      </div>
    </section>
  );
}
