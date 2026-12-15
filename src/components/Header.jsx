import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';

export function Header({ activeSection, onOpenMobileMenu, menuButtonRef }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#DCD6CB] transition-all duration-300 ${
        scrolled ? 'py-2.5' : 'py-3.5 sm:py-4'
      }`}
    >
      <div className="container-editorial flex items-center justify-between gap-4">
        <div className="shrink-0">
          <div className="hidden md:block">
            <BrandLogo variant="light" showTagline={true} size="desktop" />
          </div>
          <div className="md:hidden">
            <BrandLogo variant="light" showTagline={false} size="mobile" />
          </div>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {BRAND_CONFIG.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link-underline py-1 text-[14px] font-medium tracking-[0.02em] transition-colors ${
                  isActive ? 'text-[#101D2C] font-semibold' : 'text-[#20282F] hover:text-[#101D2C]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#consultation"
            className="group hidden sm:inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#101D2C] text-[#FFFFFF] text-[13.5px] font-semibold tracking-[0.03em] hover:bg-[#08131F] transition-colors"
          >
            <span>Schedule a Visit</span>
            <ArrowUpRight
              className="h-4 w-4 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center h-[44px] w-[44px] rounded-[4px] border border-[#DCD6CB] bg-[#FFFFFF] text-[#101D2C] hover:border-[#101D2C] transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
