import { useState } from 'react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../../data/faq';
import { Accordion } from '../ui/Accordion';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  let runningIndex = 1;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column ~35% (4 cols) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <SectionLabel>06 / FREQUENTLY ASKED QUESTIONS</SectionLabel>
              <SectionHeading id="faq-heading" className="mt-3">
                NO QUESTIONS LEFT. JUST THE WORK.
              </SectionHeading>
              <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
                Everything you need to know before getting started.
              </p>
            </div>
          </div>

          {/* Right Column ~65% (8 cols) */}
          <div className="space-y-12 lg:col-span-8">
            {FAQ_CATEGORIES.map((category) => {
              const items = FAQ_ITEMS.filter(
                (item) => item.category === category.id
              );
              const startIndex = runningIndex;
              runningIndex += items.length;

              return (
                <div key={category.id}>
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#D4FF3F]">
                    {category.label}
                  </h3>
                  <Accordion
                    items={items}
                    openId={openId}
                    onToggle={handleToggle}
                    startIndex={startIndex}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
