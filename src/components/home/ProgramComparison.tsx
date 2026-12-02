import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROGRAMS } from '../../data/programs';
import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import type { Program } from '../../types/program';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { Container } from '../ui/Container';

interface ComparisonRow {
  label: string;
  getValue: (p: Program) => string;
  highlight?: boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: 'One-time price',
    getValue: (p) => `${p.currency}${p.price}`,
    highlight: true,
  },
  {
    label: 'Program duration',
    getValue: (p) => `${p.durationWeeks} weeks`,
  },
  {
    label: 'Training frequency',
    getValue: (p) => `${p.sessionsPerWeek} sessions / week`,
  },
  {
    label: 'Experience level',
    getValue: (p) => p.experienceLevel,
  },
  {
    label: 'Primary objective',
    getValue: (p) => p.primaryObjective,
  },
  {
    label: 'Session duration',
    getValue: (p) => p.sessionDuration,
  },
  {
    label: 'Methodology',
    getValue: (p) => p.trainingMethodology,
  },
  {
    label: 'Included resources',
    getValue: (p) => p.mainIncludedResources,
  },
  {
    label: 'Lifetime access',
    getValue: () => 'Included (demo terms)',
  },
];

export function ProgramComparison() {
  const benQuote = TESTIMONIALS_BY_ID.T08;

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="border-b border-[#2A2A2A] bg-[#181818]/30 py-16 lg:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
              SIDE-BY-SIDE COMPARISON
            </p>
            <h2
              id="comparison-heading"
              className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl"
            >
              Choose the level that matches your training stage.
            </h2>
          </div>

          {benQuote && (
            <div className="max-w-md">
              <TestimonialQuote testimonial={benQuote} compact />
            </div>
          )}
        </div>

        {/* Desktop & Tablet Table */}
        <div className="mt-10 hidden overflow-x-auto border border-[#2A2A2A] bg-[#0D0D0D] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#2A2A2A]">
                <th
                  scope="col"
                  className="w-[22%] px-6 py-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]"
                >
                  Specification
                </th>
                {PROGRAMS.map((program) => (
                  <th
                    key={program.id}
                    scope="col"
                    className={`w-[26%] px-6 py-5 ${
                      program.featured
                        ? 'border-x border-[#D4FF3F]/40 bg-[#D4FF3F]/[0.04]'
                        : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-extrabold uppercase text-[#F5F5F5]">
                        {program.displayName}
                      </span>
                      {program.featured && (
                        <span className="border border-[#D4FF3F] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
                          FLAGSHIP
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A2A2A] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label} className="hover:bg-[#181818]/40">
                  <th
                    scope="row"
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#A3A3A3]"
                  >
                    {row.label}
                  </th>
                  {PROGRAMS.map((program) => (
                    <td
                      key={program.id}
                      className={`px-6 py-4 ${
                        program.featured
                          ? 'border-x border-[#D4FF3F]/40 bg-[#D4FF3F]/[0.03]'
                          : ''
                      } ${
                        'highlight' in row && row.highlight
                          ? 'font-display text-2xl font-extrabold text-[#D4FF3F]'
                          : 'text-[#F5F5F5]'
                      }`}
                    >
                      {row.label === 'Lifetime access' ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F5]">
                          <Check className="h-4 w-4 text-[#D4FF3F]" aria-hidden="true" />
                          {row.getValue(program)}
                        </span>
                      ) : (
                        row.getValue(program)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row" className="px-6 py-5 text-xs uppercase tracking-[0.1em] text-[#A3A3A3]">
                  Select
                </th>
                {PROGRAMS.map((program) => (
                  <td
                    key={program.id}
                    className={`px-6 py-5 ${
                      program.featured
                        ? 'border-x border-[#D4FF3F]/40 bg-[#D4FF3F]/[0.04]'
                        : ''
                    }`}
                  >
                    <Link
                      to={`/programs/${program.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#D4FF3F] hover:underline"
                    >
                      <span>View {program.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Compact Comparison Cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {PROGRAMS.map((program) => (
            <div
              key={program.id}
              className={`border bg-[#0D0D0D] p-5 ${
                program.featured ? 'border-[#D4FF3F]' : 'border-[#2A2A2A]'
              }`}
            >
              <div className="flex items-baseline justify-between border-b border-[#2A2A2A] pb-3">
                <div>
                  <span className="font-display text-2xl font-extrabold uppercase text-[#F5F5F5]">
                    {program.displayName}
                  </span>
                  <span className="ml-2 text-xs uppercase tracking-wider text-[#A3A3A3]">
                    {program.experienceLevel}
                  </span>
                </div>
                <span className="font-display text-2xl font-extrabold text-[#D4FF3F]">
                  {program.currency}
                  {program.price}
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A3A3A3]">Duration / Frequency</dt>
                  <dd className="font-medium text-[#F5F5F5]">
                    {program.durationWeeks} weeks · {program.sessionsPerWeek}x/wk
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A3A3A3]">Session length</dt>
                  <dd className="font-medium text-[#F5F5F5]">{program.sessionDuration}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A3A3A3]">Methodology</dt>
                  <dd className="text-right font-medium text-[#F5F5F5]">
                    {program.trainingMethodology}
                  </dd>
                </div>
              </dl>
              <Link
                to={`/programs/${program.slug}`}
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#D4FF3F]"
              >
                <span>View {program.name}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
