import { Check, Minus } from 'lucide-react';
import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import type { Program } from '../../types/program';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

interface ProgramBenefitsProps {
  program: Program;
}

export function ProgramBenefits({ program }: ProgramBenefitsProps) {
  const contextualTestimonial =
    program.id === 'foundation'
      ? TESTIMONIALS_BY_ID.T01
      : program.id === 'build'
        ? TESTIMONIALS_BY_ID.T02
        : TESTIMONIALS_BY_ID.T04;

  return (
    <section
      aria-labelledby="audience-benefits-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Who It Is For & Pain Points */}
          <div className="space-y-10 lg:col-span-6">
            <div>
              <SectionLabel>WHO THIS PROGRAM IS FOR</SectionLabel>
              <SectionHeading id="audience-benefits-heading" className="mt-3">
                {program.primaryBenefit}
              </SectionHeading>
              <ul className="mt-6 space-y-3">
                {program.targetAudience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F5F5] sm:text-base"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#D4FF3F]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#2A2A2A] pt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#A3A3A3]">
                Problems This System Solves
              </h3>
              <ul className="mt-4 space-y-2.5">
                {program.painPoints.map((pain) => (
                  <li
                    key={pain}
                    className="flex items-start gap-3 text-sm text-[#A3A3A3]"
                  >
                    <Minus
                      className="mt-1 h-4 w-4 shrink-0 text-[#D4FF3F]"
                      aria-hidden="true"
                    />
                    <span>{pain}</span>
                  </li>
                ))}
              </ul>
            </div>

            {contextualTestimonial && (
              <TestimonialQuote testimonial={contextualTestimonial} compact />
            )}
          </div>

          {/* Outcome-Focused Benefits */}
          <div className="lg:col-span-6">
            <SectionLabel>KEY TRAINING OBJECTIVES & BENEFITS</SectionLabel>
            <div className="mt-4 divide-y divide-[#2A2A2A] border border-[#2A2A2A] bg-[#181818]">
              {program.benefits.map((benefit, index) => (
                <div key={benefit.title} className="p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#D4FF3F]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F5F5F5]">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
