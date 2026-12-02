import { ASSETS } from '../../assets/images';
import { COACH_PROFILE } from '../../data/brand';
import { Container } from '../ui/Container';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { SectionHeading } from '../ui/SectionHeading';
import { SectionLabel } from '../ui/SectionLabel';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Coach Image (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#2A2A2A] bg-[#181818] p-2 sm:p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D0D0D]">
                <ResponsiveImage
                  image={ASSETS.jamesAbout}
                  alt="James Walker standing beside a loaded barbell in a dark industrial training facility."
                  width={900}
                  height={1200}
                  sizes="(min-width: 1024px) 480px, calc(100vw - 2.5rem)"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between border-t border-[#2A2A2A]/80 bg-[#0D0D0D]/85 px-4 py-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F5]">
                    {COACH_PROFILE.name.toUpperCase()} — {COACH_PROFILE.location.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story & Credentials (7 cols) */}
          <div className="lg:col-span-7">
            <SectionLabel>{COACH_PROFILE.sectionLabel}</SectionLabel>
            <SectionHeading id="about-heading" className="mt-3">
              {COACH_PROFILE.headline}
            </SectionHeading>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A3A3A3] sm:text-[17px]">
              {COACH_PROFILE.bioParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Philosophy Callout */}
            <blockquote className="mt-8 border-l-2 border-[#D4FF3F] bg-[#181818] px-6 py-4">
              <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#F5F5F5] sm:text-3xl">
                “{COACH_PROFILE.philosophyQuote}”
              </p>
            </blockquote>

            {/* Fictional Coach Credentials */}
            <div className="mt-8 border-t border-[#2A2A2A] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5F5F5]">
                  Background & Qualifications
                </h3>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3]">
                  {COACH_PROFILE.credentialsDisclosure}
                </span>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#A3A3A3] sm:grid-cols-2">
                {COACH_PROFILE.credentials.map((credential) => (
                  <li key={credential} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-[#D4FF3F]"
                    />
                    <span className="text-[#F5F5F5]">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
