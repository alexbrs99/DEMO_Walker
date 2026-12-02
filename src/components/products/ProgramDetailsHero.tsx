import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../assets/images';
import type { Program } from '../../types/program';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface ProgramDetailsHeroProps {
  program: Program;
}

export function ProgramDetailsHero({ program }: ProgramDetailsHeroProps) {
  return (
    <section
      aria-labelledby="program-hero-title"
      className="border-b border-[#2A2A2A] bg-transparent pt-8 pb-16 lg:pt-12 lg:pb-24"
    >
      <Container>
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
            <li>
              <Link to="/" className="transition-colors hover:text-[#F5F5F5]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link
                to="/#programs"
                className="transition-colors hover:text-[#F5F5F5]"
              >
                Programs
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="text-[#D4FF3F]" aria-current="page">
              {program.name}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Product Visual (5 cols) */}
          <div className="lg:col-span-5">
            <div
              className={`relative border bg-[#181818] p-2 sm:p-3 ${
                program.featured ? 'border-[#D4FF3F]' : 'border-[#2A2A2A]'
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D0D0D]">
                <ResponsiveImage
                  image={ASSETS.programs[program.id]}
                  alt={program.imageAlt}
                  width={896}
                  height={1200}
                  sizes="(min-width: 1024px) 480px, calc(100vw - 2.5rem)"
                  priority
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between border-t border-[#2A2A2A] bg-[#0D0D0D]/85 px-4 py-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4FF3F]">
                    {program.featuredLabel
                      ? program.featuredLabel
                      : `${program.editorialNumber} / ${program.name}`}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                    {program.experienceLevel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sales Hero Details (7 cols) */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4FF3F]">
              {program.editorialNumber} / {program.experienceLevel.toUpperCase()} TRAINING SYSTEM
            </p>

            <h1
              id="program-hero-title"
              className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-7xl"
            >
              {program.displayName}
            </h1>

            <p className="mt-3 text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
              {program.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              {program.fullDescription}
            </p>

            {/* Quick Spec Strip */}
            <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[#2A2A2A] py-5 sm:grid-cols-4">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  Duration
                </dt>
                <dd className="mt-1 text-base font-bold text-[#F5F5F5]">
                  {program.durationWeeks} weeks
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  Frequency
                </dt>
                <dd className="mt-1 text-base font-bold text-[#F5F5F5]">
                  {program.sessionsPerWeek} sessions/wk
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  Session Length
                </dt>
                <dd className="mt-1 text-base font-bold text-[#F5F5F5]">
                  {program.sessionDuration}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                  Level
                </dt>
                <dd className="mt-1 text-base font-bold text-[#D4FF3F]">
                  {program.experienceLevel}
                </dd>
              </div>
            </dl>

            {/* Pricing + Primary Purchase CTA */}
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-5xl font-extrabold tracking-tight text-[#F5F5F5]">
                    {program.currency}
                    {program.price}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4FF3F]">
                    One-time payment
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  {program.weeklyEquivalent}
                </p>
              </div>

              <Button
                to={`/checkout/${program.id}`}
                variant="primary"
                className="w-full sm:w-auto sm:min-w-[240px]"
              >
                <span>Buy {program.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            {/* Compact Reassurance */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A3A3A3]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D4FF3F]" aria-hidden="true" />
                <span>{program.guaranteeStatement}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4FF3F]" aria-hidden="true" />
                <span>{program.accessStatement}</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
