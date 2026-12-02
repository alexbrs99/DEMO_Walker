import { ArrowDown, ArrowRight, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../../assets/images';
import { BRAND } from '../../data/brand';
import { scrollToSectionId } from '../../utils/navigation';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const factIcons = [Calendar, Clock, CheckCircle2];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#2A2A2A] bg-transparent"
    >
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column — 55-60% (7 of 12 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
              <span className="text-[#D4FF3F]">{BRAND.heroEyebrowPrefix}</span>
              {' — '}
              {BRAND.heroEyebrowSuffix}
            </p>

            <h1
              id="hero-heading"
              className="font-sans text-[42px] font-extrabold leading-[0.96] tracking-[-0.03em] text-[#F5F5F5] sm:text-[60px] lg:text-[74px] xl:text-[84px]"
            >
              Build a body
              <br />
              that performs.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              {BRAND.heroSubheadline}
            </p>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Button
                variant="primary"
                onClick={() => scrollToSectionId('programs')}
                className="w-full sm:w-auto"
              >
                <span>{BRAND.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <button
                type="button"
                onClick={() => scrollToSectionId('comparison')}
                className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#A3A3A3] transition-colors hover:text-[#F5F5F5] cursor-pointer"
              >
                <span>{BRAND.heroSecondaryLink}</span>
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </button>
            </div>

            <div className="mt-10 border-t border-[#2A2A2A] pt-6">
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {BRAND.heroQuickFacts.map((fact, idx) => {
                  const Icon = factIcons[idx] ?? CheckCircle2;
                  return (
                    <li
                      key={fact}
                      className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#A3A3A3] sm:text-[13px]"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#D4FF3F]"
                        aria-hidden="true"
                      />
                      <span>{fact}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          {/* Right column — 40-45% (5 of 12 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative border border-[#2A2A2A] bg-[#181818] p-2 sm:p-3 bg-diagonal-tech">
              {/* Minimal technical corner ticks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#D4FF3F]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -bottom-px h-4 w-4 border-r-2 border-b-2 border-[#D4FF3F]"
              />

              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D0D0D]">
                <ResponsiveImage
                  image={ASSETS.jamesHero}
                  alt="James Walker, fictional strength coach, standing in minimalist black athletic apparel inside a dark industrial gym."
                  width={900}
                  height={1200}
                  sizes="(min-width: 1024px) 480px, calc(100vw - 2.5rem)"
                  priority
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-transparent"
                />
                <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between border-t border-[#2A2A2A]/80 bg-[#0D0D0D]/80 px-4 py-2.5 backdrop-blur-[2px]">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F5F5]">
                    {BRAND.heroPortraitLabel}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A3A3A3]">
                    DEMO PERSONA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
