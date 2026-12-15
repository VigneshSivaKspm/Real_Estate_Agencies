import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function PrimaryButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  icon: Icon = ArrowUpRight,
  showIcon = true,
  className = '',
  ...props
}) {
  const variantClasses = {
    primary:
      'bg-[#101D2C] text-[#FFFFFF] border border-[#101D2C] hover:bg-[#08131F] hover:border-[#08131F]',
    secondary:
      'bg-transparent text-[#101D2C] border border-[#101D2C] hover:bg-[#101D2C] hover:text-[#FFFFFF]',
    secondaryLight:
      'bg-transparent text-[#F8F5EF] border border-[#E4D3B3]/60 hover:bg-[#F8F5EF] hover:text-[#101D2C] hover:border-[#F8F5EF]',
    gold:
      'bg-[#C5A46D] text-[#101D2C] border border-[#C5A46D] hover:bg-[#E4D3B3] hover:border-[#E4D3B3] font-semibold',
  };

  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[4px] text-[13.5px] font-semibold tracking-[0.04em] transition-all duration-300 cursor-pointer select-none';

  const combined = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`;

  const iconEl = showIcon && Icon && (
    <Icon
      className="h-4 w-4 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={combined} {...props}>
        <span>{children}</span>
        {iconEl}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combined} {...props}>
      <span>{children}</span>
      {iconEl}
    </button>
  );
}
