import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function DeveloperCredit({ className = '' }) {
  return (
    <div className={`developer-credit-bar py-4 px-4 text-center ${className}`}>
      <p className="developer-credit-text">
        <span>{BRAND_CONFIG.developer.prefix}</span>
        <a
          href={BRAND_CONFIG.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {BRAND_CONFIG.developer.name}
        </a>
      </p>
    </div>
  );
}
