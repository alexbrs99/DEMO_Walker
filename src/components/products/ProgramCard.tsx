import { ArrowRight, Check, Clock, Dumbbell, Repeat } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../assets/images';
import type { Program } from '../../types/program';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface ProgramCardProps {
  program: Program;
}

export function ProgramCard({ program }: ProgramCardProps) {
  const isFlagship = program.featured;

  return (
    <article
      className={`group relative flex flex-col border bg-[#181818] transition-colors ${
        isFlagship
          ? 'border-[#D4FF3F] lg:-my-2 lg:bg-[#1C1C1C]'
          : 'border-[#2A2A2A] hover:border-[#444444]'
      }`}
    >
      {/* Editorial Top Bar */}
      <div
        className={`flex items-center justify-between border-b px-6 py-3.5 ${
          isFlagship
            ? 'border-[#D4FF3F]/30 bg-[#D4FF3F]/10'
            : 'border-[#2A2A2A] bg-[#0D0D0D]/50'
        }`}
      >
        <span
          className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
            isFlagship ? 'text-[#D4FF3F]' : 'text-[#A3A3A3]'
          }`}
        >
          {program.featuredLabel
            ? program.featuredLabel
            : `${program.editorialNumber} / ${program.experienceLevel.toUpperCase()}`}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
          {program.experienceLevel}
        </span>
      </div>

      {/* Program Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#2A2A2A] bg-[#0D0D0D]">
        <ResponsiveImage
          image={ASSETS.programs[program.id]}
          alt={program.imageAlt}
          width={896}
          height={1200}
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, calc(100vw - 2.5rem)"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent opacity-60"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#F5F5F5]">
          {program.displayName}
        </h3>
        <p className="mt-1.5 text-sm font-semibold text-[#D4FF3F]">
          {program.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
          {program.shortDescription}
        </p>

        {/* Key Specs Row */}
        <dl className="mt-6 grid grid-cols-3 gap-2 border-y border-[#2A2A2A] py-3.5 text-xs">
          <div>
            <dt className="flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
              <Repeat className="h-3 w-3 text-[#D4FF3F]" aria-hidden="true" />
              Duration
            </dt>
            <dd className="mt-1 font-semibold text-[#F5F5F5]">
              {program.durationWeeks} weeks
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
              <Dumbbell className="h-3 w-3 text-[#D4FF3F]" aria-hidden="true" />
              Frequency
            </dt>
            <dd className="mt-1 font-semibold text-[#F5F5F5]">
              {program.sessionsPerWeek}x / week
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#A3A3A3]">
              <Clock className="h-3 w-3 text-[#D4FF3F]" aria-hidden="true" />
              Session
            </dt>
            <dd className="mt-1 font-semibold text-[#F5F5F5]">
              {program.sessionDuration.replace(' (varies for endurance)', '')}
            </dd>
          </div>
        </dl>

        {/* Concise Feature Selection */}
        <ul className="mt-5 flex-1 space-y-2.5">
          {program.cardFeatures.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-[#F5F5F5]"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF3F]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Price + CTA */}
        <div className="mt-7 border-t border-[#2A2A2A] pt-6">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="font-display text-4xl font-extrabold tracking-tight text-[#F5F5F5]">
                {program.currency}
                {program.price}
              </span>
              <span className="ml-2 text-xs font-medium uppercase tracking-[0.12em] text-[#A3A3A3]">
                One-time
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-[0.1em] text-[#A3A3A3]">
              No subscription
            </span>
          </div>
          <p className="mt-1 text-xs text-[#A3A3A3]">
            {program.weeklyEquivalent}
          </p>

          <Link
            to={`/programs/${program.slug}`}
            className={`mt-5 flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-[4px] px-6 text-sm font-bold uppercase tracking-[0.08em] transition-colors ${
              isFlagship
                ? 'bg-[#D4FF3F] text-[#0D0D0D] hover:bg-[#e1ff73]'
                : 'border border-[#333333] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#D4FF3F] hover:text-[#D4FF3F]'
            }`}
          >
            <span>View Program</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
