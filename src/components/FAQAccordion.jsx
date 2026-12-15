import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export function FAQAccordion({ faqs }) {
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#DCD6CB] border-y border-[#DCD6CB]">
      {faqs.map((faq, idx) => {
        const isOpen = openId === faq.id;
        const panelId = `${faq.id}-panel`;
        const buttonId = `${faq.id}-button`;

        return (
          <div key={faq.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(faq.id)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group min-h-[56px]"
              >
                <span className="flex items-baseline gap-3.5 pr-2">
                  <span className="text-[12px] font-semibold tracking-[0.14em] text-[#987342] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-editorial text-[1.28rem] sm:text-[1.45rem] font-semibold text-[#101D2C] group-hover:text-[#987342] transition-colors leading-snug">
                    {faq.question}
                  </span>
                </span>

                <span
                  className={`inline-flex shrink-0 h-9 w-9 items-center justify-center rounded-[4px] border transition-colors ${
                    isOpen
                      ? 'border-[#101D2C] bg-[#101D2C] text-[#FFFFFF]'
                      : 'border-[#DCD6CB] bg-transparent text-[#101D2C] group-hover:border-[#101D2C]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4 stroke-[1.75]" />
                  ) : (
                    <Plus className="h-4 w-4 stroke-[1.75]" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen ? 'true' : 'false'}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="pb-5 pl-8 sm:pl-9 pr-4 text-[15px] leading-[1.72] text-[#626C75]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
