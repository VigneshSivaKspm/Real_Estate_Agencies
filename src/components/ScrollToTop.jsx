import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 680);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-5 sm:right-7 z-30 inline-flex items-center justify-center h-[44px] w-[44px] rounded-[4px] border border-[#101D2C] bg-[#F8F5EF]/95 text-[#101D2C] shadow-sm hover:bg-[#101D2C] hover:text-[#F8F5EF] transition-colors cursor-pointer"
    >
      <ArrowUp className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
    </button>
  );
}
