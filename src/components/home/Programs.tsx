import { CheckCircle2, CreditCard, ShieldCheck, Unlock } from 'lucide-react';
import { PROGRAMS } from '../../data/programs';
import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import { ProgramCard } from '../products/ProgramCard';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

const REASSURANCE_ITEMS = [
  { icon: ShieldCheck, label: '14-day money-back guarantee' },
  { icon: CheckCircle2, label: 'Instant digital access' },
  { icon: CreditCard, label: 'One-time payment' },
  { icon: Unlock, label: 'Lifetime access' },
] as const;

export function Programs() {
  const jackQuote = TESTIMONIALS_BY_ID.T02;

  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>01 / THE TRAINING SYSTEMS</SectionLabel>
            <SectionHeading id="programs-heading" className="mt-3">
              Different goals. Same standard.
            </SectionHeading>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              Find the training system built for where you are and where you
              want to go.
            </p>
          </div>

          <div className="lg:col-span-5">
            {jackQuote && <TestimonialQuote testimonial={jackQuote} compact />}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        {/* Purchase Reassurance Strip */}
        <div className="mt-10 border border-[#2A2A2A] bg-[#181818]/60 px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {REASSURANCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#F5F5F5]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#D4FF3F]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3]">
              Proposed demo commercial & delivery terms
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
