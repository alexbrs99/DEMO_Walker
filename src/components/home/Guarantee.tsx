import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GUARANTEE } from '../../data/brand';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

export function Guarantee() {
  return (
    <section
      id="guarantee"
      aria-labelledby="guarantee-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-24"
    >
      <Container>
        <div className="border border-[#2A2A2A] bg-[#181818]/60 p-7 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <ShieldCheck
                  className="h-6 w-6 shrink-0 text-[#D4FF3F]"
                  aria-hidden="true"
                />
                <SectionLabel>{GUARANTEE.sectionLabel}</SectionLabel>
              </div>

              <SectionHeading id="guarantee-heading" className="mt-4">
                {GUARANTEE.headline}
              </SectionHeading>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                {GUARANTEE.copy}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  to="/refund-policy"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4FF3F] hover:underline"
                >
                  <span>Read Demonstration Refund Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <span className="text-xs text-[#A3A3A3]">
                  {GUARANTEE.disclosure}
                </span>
              </div>
            </div>

            <div className="border-t border-[#2A2A2A] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-[#D4FF3F] sm:text-5xl">
                14 DAYS.
              </p>
              <p className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-[#F5F5F5]">
                100% MONEY-BACK GUARANTEE.
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                {GUARANTEE.subStatement}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
