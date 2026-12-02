import { BookOpen, CheckSquare, ClipboardList, Lock, Utensils } from 'lucide-react';
import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

const SYSTEM_PILLARS = [
  {
    number: '01',
    title: 'KNOW WHAT TO TRAIN.',
    description:
      'Every session has a purpose. No turning up to the gym and deciding on the spot what exercises feel right.',
  },
  {
    number: '02',
    title: 'KNOW HOW TO PROGRESS.',
    description:
      'A framework that develops with you. Clear rep targets, load progression cues, and structured deload logic.',
  },
  {
    number: '03',
    title: "KNOW WHAT'S WORKING.",
    description:
      'Track your performance, not just your attendance. Review sets, loads, and measurable strength output week by week.',
  },
] as const;

export function ProgramPreview() {
  const adamQuote = TESTIMONIALS_BY_ID.T03;

  return (
    <section
      id="inside-system"
      aria-labelledby="inside-system-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Custom HTML/CSS Product Previews (7 cols) */}
          <div className="space-y-5 lg:col-span-7">
            {/* Primary Workout Sheet Preview */}
            <div className="border border-[#333333] bg-[#181818] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A2A] pb-4">
                <div className="flex items-center gap-3">
                  <ClipboardList className="h-4 w-4 text-[#D4FF3F]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5F5F5]">
                    BUILD / WEEK 01
                  </span>
                </div>
                <span className="border border-[#D4FF3F]/50 bg-[#D4FF3F]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4FF3F]">
                  PREVIEW
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F5F5F5]">
                  UPPER BODY A
                </h3>
                <span className="text-xs uppercase tracking-[0.12em] text-[#A3A3A3]">
                  Est. 55–65 min
                </span>
              </div>

              {/* Sample Table */}
              <div className="mt-4 overflow-hidden border border-[#2A2A2A] bg-[#0D0D0D]">
                <div className="grid grid-cols-12 border-b border-[#2A2A2A] bg-[#181818]/70 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  <span className="col-span-6">Exercise</span>
                  <span className="col-span-3">Sets × Reps</span>
                  <span className="col-span-3 text-right">Target</span>
                </div>

                {/* Illustrative Open Row */}
                <div className="grid grid-cols-12 items-center border-b border-[#2A2A2A] px-4 py-3.5 text-sm">
                  <div className="col-span-6 pr-2">
                    <p className="font-semibold text-[#F5F5F5]">
                      Incline Dumbbell Press
                    </p>
                    <p className="mt-0.5 text-xs text-[#A3A3A3]">
                      30° bench · Controlled 2s lowering
                    </p>
                  </div>
                  <div className="col-span-3 font-mono text-xs font-semibold text-[#D4FF3F]">
                    3 × 8–10
                  </div>
                  <div className="col-span-3 text-right text-xs text-[#F5F5F5]">
                    1–2 RIR
                  </div>
                </div>

                {/* Locked / Exclusive Rows (no hidden real workouts behind CSS blur) */}
                {[
                  '02 / Primary Upper Back Row Pattern',
                  '03 / Secondary Chest & Shoulder Volume',
                  '04 / Arm Isolation & Finisher Protocol',
                ].map((placeholderRow) => (
                  <div
                    key={placeholderRow}
                    className="flex items-center justify-between border-b border-[#2A2A2A]/70 px-4 py-3 text-xs text-[#A3A3A3] last:border-b-0"
                  >
                    <span className="font-medium">{placeholderRow}</span>
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                      <Lock className="h-3 w-3 text-[#D4FF3F]" aria-hidden="true" />
                      Included in full system
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A3A3A3]">
                <span>Full training system included with BUILD.</span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#D4FF3F]">
                  Illustrative sample only
                </span>
              </div>
            </div>

            {/* Secondary Supporting Artifact Mockups */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Weekly Overview */}
              <div className="border border-[#2A2A2A] bg-[#181818] p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  <span>WEEKLY SPLIT</span>
                  <BookOpen className="h-3.5 w-3.5 text-[#D4FF3F]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-lg font-bold uppercase text-[#F5F5F5]">
                  4-DAY STRUCTURE
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#A3A3A3]">
                  <li className="flex justify-between border-b border-[#2A2A2A] pb-1">
                    <span>MON</span>
                    <span className="text-[#F5F5F5]">Upper A</span>
                  </li>
                  <li className="flex justify-between border-b border-[#2A2A2A] pb-1">
                    <span>TUE</span>
                    <span className="text-[#F5F5F5]">Lower A</span>
                  </li>
                  <li className="flex justify-between border-b border-[#2A2A2A] pb-1">
                    <span>THU</span>
                    <span className="text-[#F5F5F5]">Upper B</span>
                  </li>
                  <li className="flex justify-between">
                    <span>FRI</span>
                    <span className="text-[#F5F5F5]">Lower B</span>
                  </li>
                </ul>
              </div>

              {/* Progress Tracker Preview */}
              <div className="border border-[#2A2A2A] bg-[#181818] p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  <span>TRACKER LOG</span>
                  <CheckSquare className="h-3.5 w-3.5 text-[#D4FF3F]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-lg font-bold uppercase text-[#F5F5F5]">
                  PROGRESSION LOG
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between bg-[#0D0D0D] px-2.5 py-1.5">
                    <span className="text-[#A3A3A3]">WK 01</span>
                    <span className="font-mono text-[#F5F5F5]">30 kg × 8, 8, 8</span>
                  </div>
                  <div className="flex items-center justify-between bg-[#0D0D0D] px-2.5 py-1.5">
                    <span className="text-[#A3A3A3]">WK 02</span>
                    <span className="font-mono text-[#D4FF3F]">30 kg × 9, 9, 9</span>
                  </div>
                  <p className="text-[11px] text-[#A3A3A3]">
                    Sample progression layout
                  </p>
                </div>
              </div>

              {/* Manual & Nutrition Guide Preview */}
              <div className="border border-[#2A2A2A] bg-[#181818] p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  <span>SYSTEM MANUAL</span>
                  <Utensils className="h-3.5 w-3.5 text-[#D4FF3F]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-lg font-bold uppercase text-[#F5F5F5]">
                  FUEL & EXECUTION
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#A3A3A3]">
                  <li>• Exercise execution cues</li>
                  <li>• Protein & calorie framework</li>
                  <li>• Equipment swap logic</li>
                  <li>• Missed-session protocol</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Benefit-Driven Sales Copy (5 cols) */}
          <div className="lg:col-span-5">
            <SectionLabel>02 / INSIDE THE SYSTEM</SectionLabel>
            <SectionHeading id="inside-system-heading" className="mt-3">
              Everything you need. Nothing you don't.
            </SectionHeading>
            <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
              A complete training system that takes the guesswork out of every
              session. Know what to do. Know how to progress.
            </p>

            <div className="mt-8 divide-y divide-[#2A2A2A] border-y border-[#2A2A2A]">
              {SYSTEM_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
                    {pillar.number} / {pillar.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {adamQuote && (
              <div className="mt-7">
                <TestimonialQuote testimonial={adamQuote} compact />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
