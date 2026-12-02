import { ArrowRight } from 'lucide-react';
import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import { getTransformationByProgramId } from '../../data/transformations';
import type { Program } from '../../types/program';
import { BeforeAfterComparison } from '../testimonials/BeforeAfterComparison';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { TransformationMetrics } from '../testimonials/TransformationMetrics';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

interface ProgramTestimonialProps {
  program: Program;
}

export function ProgramTestimonial({ program }: ProgramTestimonialProps) {
  const transformation = getTransformationByProgramId(program.id);

  const ctaTestimonial =
    program.id === 'foundation'
      ? TESTIMONIALS_BY_ID.T09
      : program.id === 'build'
        ? TESTIMONIALS_BY_ID.T06
        : TESTIMONIALS_BY_ID.T07;

  return (
    <section
      aria-labelledby="program-story-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-24"
    >
      <Container>
        {transformation && (
          <div>
            <SectionLabel>ILLUSTRATIVE {program.name} STORY</SectionLabel>
            <SectionHeading id="program-story-heading" className="mt-3">
              {transformation.headline}
            </SectionHeading>

            <div className="mt-8 border border-[#2A2A2A] bg-[#181818] p-5 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <BeforeAfterComparison transformation={transformation} />
                </div>

                <div className="space-y-6 lg:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A2A] pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4FF3F]">
                        {transformation.customerName}, {transformation.customerAge} —{' '}
                        {transformation.occupation}
                      </p>
                      <p className="mt-1 text-xs text-[#A3A3A3]">
                        {transformation.duration} · {transformation.trainingFrequency}
                      </p>
                    </div>
                    <span className="border border-[#333333] bg-[#0D0D0D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A3A3A3]">
                      Fictional Demo Story
                    </span>
                  </div>

                  <TransformationMetrics transformation={transformation} />

                  <p className="text-base leading-relaxed text-[#A3A3A3]">
                    “{transformation.story}”
                  </p>

                  {ctaTestimonial && (
                    <TestimonialQuote testimonial={ctaTestimonial} compact />
                  )}

                  <div className="border-t border-[#2A2A2A] pt-5">
                    <Button
                      to={`/checkout/${program.id}`}
                      variant="primary"
                      className="w-full sm:w-auto"
                    >
                      <span>Buy {program.name} — {program.currency}{program.price}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
