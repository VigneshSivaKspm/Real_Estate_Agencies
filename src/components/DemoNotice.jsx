import React from 'react';
import { Info } from 'lucide-react';

export function DemoNotice({ message, variant = 'light', className = '' }) {
  const styles =
    variant === 'dark'
      ? 'border-[#C5A46D]/30 bg-[#08131F]/80 text-[#E4D3B3]'
      : 'border-[#DCD6CB] bg-[#EDE8DF]/75 text-[#626C75]';

  const iconColor = variant === 'dark' ? 'text-[#C5A46D]' : 'text-[#987342]';

  return (
    <div
      role="note"
      className={`inline-flex items-start sm:items-center gap-2.5 rounded-[4px] border px-3.5 py-2 text-xs leading-relaxed ${styles} ${className}`}
    >
      <Info className={`h-3.5 w-3.5 shrink-0 mt-0.5 sm:mt-0 stroke-[1.75] ${iconColor}`} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
