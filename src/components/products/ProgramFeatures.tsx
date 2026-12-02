import { Check, ClipboardList, Lock } from 'lucide-react';
import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import type { Program } from '../../types/program';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

interface ProgramFeaturesProps {
  program: Program;
}

export function ProgramFeatures({ program }: ProgramFeaturesProps) {
  const previewTestimonial =
    program.id === 'build' ? TESTIMONIALS_BY_ID.T03 : undefined;

  return (
    <section
      aria-labelledby="deliverables-heading"
      className="border-b border-[#2A2A2A] bg-[#181818]/30 py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Included Features & Deliverables */}
          <div className="lg:col-span-6">
            <SectionLabel>INCLUDED IN {program.name}</SectionLabel>
            <SectionHeading id="deliverables-heading" className="mt-3">
              A complete training system. No missing pieces.
            </SectionHeading>

            <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-[#2A2A2A] pt-6 sm:grid-cols-2">
              {program.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-snug text-[#F5F5F5]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF3F]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Partial Sample Preview */}
          <div className="space-y-6 lg:col-span-6">
            <div className="border border-[#333333] bg-[#181818] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
                <div className="flex items-center gap-2.5">
                  <ClipboardList
                    className="h-4 w-4 text-[#D4FF3F]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5F5F5]">
                    {program.samplePreview.header}
                  </span>
                </div>
                <span className="border border-[#D4FF3F]/50 bg-[#D4FF3F]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
                  {program.samplePreview.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-wide text-[#F5F5F5]">
                {program.samplePreview.workoutTitle}
              </h3>

              <div className="mt-4 border border-[#2A2A2A] bg-[#0D0D0D]">
                <div className="border-b border-[#2A2A2A] px-4 py-3.5">
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    01 / {program.samplePreview.sampleExercise}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#D4FF3F]">
                    {program.samplePreview.sampleDetail}
                  </p>
                </div>

                {program.samplePreview.lockedRows.map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between border-b border-[#2A2A2A]/70 px-4 py-3 text-xs text-[#A3A3A3] last:border-b-0"
                  >
                    <span>{row}</span>
                    <Lock
                      className="h-3.5 w-3.5 shrink-0 text-[#D4FF3F]"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-[#A3A3A3]">
                {program.samplePreview.footerNote} Complete workouts and
                tracking files are not exposed in this public prototype.
              </p>
            </div>

            {previewTestimonial && (
              <TestimonialQuote testimonial={previewTestimonial} compact />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
