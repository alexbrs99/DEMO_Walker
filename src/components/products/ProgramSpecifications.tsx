import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import type { Program } from '../../types/program';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';

interface ProgramSpecificationsProps {
  program: Program;
}

export function ProgramSpecifications({ program }: ProgramSpecificationsProps) {
  const specTestimonial =
    program.id === 'foundation'
      ? TESTIMONIALS_BY_ID.T05
      : program.id === 'build'
        ? TESTIMONIALS_BY_ID.T08
        : undefined;

  const specs = [
    { label: 'Program Duration', value: `${program.durationWeeks} weeks` },
    { label: 'Weekly Frequency', value: `${program.sessionsPerWeek} training sessions per week` },
    { label: 'Estimated Session Length', value: program.sessionDuration },
    { label: 'Recommended Level', value: program.experienceLevel },
    { label: 'Training Methodology', value: program.trainingMethodology },
    {
      label: 'Exercise Substitutions',
      value: program.exerciseSubstitutionIncluded
        ? 'Included (substitution library)'
        : 'Standard core gym movements',
    },
    { label: 'Payment Structure', value: `${program.currency}${program.price} one-time · No subscription` },
    { label: 'Access Model (Demo)', value: 'Intended instant & lifetime digital access' },
  ];

  return (
    <section
      aria-labelledby="specs-heading"
      className="border-b border-[#2A2A2A] bg-[#181818]/30 py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionLabel>PROGRAM SPECIFICATIONS</SectionLabel>
            <h2
              id="specs-heading"
              className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl"
            >
              Built to fit your schedule and equipment.
            </h2>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#A3A3A3]">
              <div className="border-l-2 border-[#333333] pl-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5F5F5]">
                  Equipment Requirements
                </h3>
                <p className="mt-1.5">{program.equipmentRequirements}</p>
              </div>
              <div className="border-l-2 border-[#333333] pl-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5F5F5]">
                  Nutrition Framework
                </h3>
                <p className="mt-1.5">{program.nutritionGuidance}</p>
              </div>
            </div>

            {specTestimonial && (
              <div className="mt-7">
                <TestimonialQuote testimonial={specTestimonial} compact />
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-[#2A2A2A] border border-[#2A2A2A] bg-[#0D0D0D]">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A3A3A3] sm:col-span-5">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#F5F5F5] sm:col-span-7">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
