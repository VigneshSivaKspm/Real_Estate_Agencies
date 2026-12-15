import React from 'react';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  titleAs: HeadingTag = 'h2',
}) {
  const isDark = theme === 'dark';
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'mx-auto text-center max-w-3xl' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-3 mb-4 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span
            className={`h-[1px] w-7 ${
              isDark ? 'bg-[#C5A46D]' : 'bg-[#987342]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] ${
              isDark ? 'text-[#C5A46D]' : 'text-[#987342]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <HeadingTag
        className={`text-section-heading ${
          isDark ? 'text-[#F8F5EF]' : 'text-[#101D2C]'
        }`}
      >
        {title}
      </HeadingTag>

      {description && (
        <p
          className={`mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-[1.7] ${
            isDark ? 'text-[#DCD6CB]' : 'text-[#626C75]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
