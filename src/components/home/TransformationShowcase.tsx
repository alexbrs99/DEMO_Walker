import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  INITIAL_TRANSFORMATION_INDEX,
  TRANSFORMATIONS,
} from '../../data/transformations';
import { BeforeAfterComparison } from '../testimonials/BeforeAfterComparison';
import { TransformationMetrics } from '../testimonials/TransformationMetrics';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

export function TransformationShowcase() {
  const [activeIndex, setActiveIndex] = useState(INITIAL_TRANSFORMATION_INDEX);
  const shouldReduceMotion = useReducedMotion();

  const current = TRANSFORMATIONS[activeIndex];
  const total = TRANSFORMATIONS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="transformations"
      aria-labelledby="transformations-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>04 / THE TRANSFORMATIONS</SectionLabel>
            <SectionHeading id="transformations-heading" className="mt-3">
              THE WORK. THE PROGRESS.
            </SectionHeading>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              Different starting points. Different goals. One commitment to
              getting better.
            </p>
          </div>

          {/* Accessible Manual Carousel Controls (no auto-rotation) */}
          <div className="flex items-center gap-4">
            <span
              className="font-mono text-xs font-semibold tracking-[0.16em] text-[#A3A3A3]"
              aria-live="polite"
            >
              <span className="text-[#D4FF3F]">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(total).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous illustrative transformation"
                className="flex h-11 w-11 items-center justify-center border border-[#333333] bg-[#181818] text-[#F5F5F5] transition-colors hover:border-[#D4FF3F] hover:text-[#D4FF3F] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next illustrative transformation"
                className="flex h-11 w-11 items-center justify-center border border-[#333333] bg-[#181818] text-[#F5F5F5] transition-colors hover:border-[#D4FF3F] hover:text-[#D4FF3F] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Program Selector Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2 border-b border-[#2A2A2A] pb-4"
          role="tablist"
          aria-label="Select illustrative transformation story"
        >
          {TRANSFORMATIONS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#D4FF3F] text-[#0D0D0D]'
                    : 'border border-[#2A2A2A] bg-[#181818] text-[#A3A3A3] hover:border-[#444444] hover:text-[#F5F5F5]'
                }`}
              >
                {item.customerName} · {item.programName}
              </button>
            );
          })}
        </div>

        {/* Active Transformation Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mt-8 border border-[#2A2A2A] bg-[#181818] p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Before / After Comparison (6 cols) */}
              <div className="lg:col-span-6">
                <BeforeAfterComparison transformation={current} />
              </div>

              {/* Right: Story, Metrics & CTA (6 cols) */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A2A] pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4FF3F]">
                        {current.programName} · {current.duration.toUpperCase()} ·{' '}
                        {current.trainingFrequency.toUpperCase()}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#A3A3A3]">
                        {current.customerName}, {current.customerAge} —{' '}
                        {current.occupation}
                      </p>
                    </div>
                    <span className="border border-[#333333] bg-[#0D0D0D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A3A3A3]">
                      Fictional Demo Story
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl">
                    “{current.headline}”
                  </h3>

                  <div className="mt-6">
                    <TransformationMetrics transformation={current} />
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-[#A3A3A3]">
                    “{current.story}”
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[#2A2A2A] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    to={`/programs/${current.programId}`}
                    className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[4px] bg-[#D4FF3F] px-7 text-sm font-bold uppercase tracking-[0.08em] text-[#0D0D0D] transition-colors hover:bg-[#e1ff73]"
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <p className="text-[11px] leading-snug text-[#A3A3A3]">
                    {current.disclosure}. Results are illustrative and not
                    guaranteed.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
