import { useId } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { FaqItem } from '../../types/faq';

interface AccordionProps {
  items: FaqItem[];
  openId: string | null;
  onToggle: (id: string) => void;
  startIndex?: number;
}

export function Accordion({
  items,
  openId,
  onToggle,
  startIndex = 1,
}: AccordionProps) {
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="divide-y divide-[#2A2A2A] border-y border-[#2A2A2A]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const numberLabel = String(startIndex + idx).padStart(2, '0');
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onToggle(item.id)}
                className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-[#F5F5F5] cursor-pointer"
              >
                <span className="flex items-baseline gap-4 pr-2">
                  <span
                    className={`font-mono text-xs tracking-wider ${
                      isOpen ? 'text-[#D4FF3F]' : 'text-[#A3A3A3]'
                    }`}
                  >
                    {numberLabel}
                  </span>
                  <span
                    className={`text-base font-semibold leading-snug sm:text-lg ${
                      isOpen ? 'text-[#D4FF3F]' : 'text-[#F5F5F5]'
                    }`}
                  >
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center border transition-colors ${
                    isOpen
                      ? 'border-[#D4FF3F] text-[#D4FF3F]'
                      : 'border-[#333333] text-[#A3A3A3]'
                  }`}
                >
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pl-9 pr-8 text-[15px] leading-relaxed text-[#A3A3A3] sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
