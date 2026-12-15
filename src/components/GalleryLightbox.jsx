import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll('button:not([disabled])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!currentItem) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(items.length).padStart(2, '0');

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Architectural showcase lightbox: ${currentItem.title}`}
      className="fixed inset-0 z-50 bg-[#08131F]/95 flex flex-col justify-between p-4 sm:p-6 lg:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 text-[#F8F5EF]">
        <div className="flex items-center gap-3 text-[12px] tracking-[0.14em] uppercase">
          <span className="font-semibold text-[#C5A46D]">
            {formattedIndex} / {formattedTotal}
          </span>
          <span className="hidden sm:inline text-[#DCD6CB]/60">|</span>
          <span className="hidden sm:inline text-[#DCD6CB]">
            Illustrative Architecture Photography
          </span>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex items-center justify-center h-[44px] w-[44px] rounded-[4px] border border-[#DCD6CB]/30 text-[#F8F5EF] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        <div className="w-full max-w-5xl max-h-[72vh] aspect-[16/10] rounded-[4px] overflow-hidden border border-[#DCD6CB]/20 bg-[#101D2C]">
          <ImageWithFallback
            src={currentItem.image}
            alt={currentItem.imageAlt}
            loading="eager"
            className="h-full w-full object-contain bg-[#08131F]"
            aspectLabel={currentItem.title}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DCD6CB]/15 pt-4 text-[#F8F5EF]">
        <div>
          <h3 className="font-editorial text-[1.45rem] sm:text-[1.75rem] font-semibold">
            {currentItem.title}
          </h3>
          <p className="mt-1 text-[13.5px] text-[#DCD6CB]">{currentItem.caption}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous architectural photograph"
            className="inline-flex items-center justify-center h-[44px] px-4 rounded-[4px] border border-[#DCD6CB]/30 text-[#F8F5EF] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer gap-1.5 text-[13px] font-medium"
          >
            <ChevronLeft className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next architectural photograph"
            className="inline-flex items-center justify-center h-[44px] px-4 rounded-[4px] border border-[#DCD6CB]/30 text-[#F8F5EF] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer gap-1.5 text-[13px] font-medium"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
