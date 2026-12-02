import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ASSETS } from '../assets/images';
import { Guarantee } from '../components/home/Guarantee';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { ProgramBenefits } from '../components/products/ProgramBenefits';
import { ProgramDetailsHero } from '../components/products/ProgramDetailsHero';
import { ProgramFeatures } from '../components/products/ProgramFeatures';
import { ProgramSpecifications } from '../components/products/ProgramSpecifications';
import { ProgramTestimonial } from '../components/products/ProgramTestimonial';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { COACH_PROFILE } from '../data/brand';
import { getProgramFaqs } from '../data/faq';
import { getProgramById } from '../data/programs';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import { NotFound } from './NotFound';

export function ProgramDetails() {
  const { programId } = useParams<{ programId: string }>();
  const program = getProgramById(programId);

  useDocumentTitle(
    program
      ? `${program.name} — WALKER PERFORMANCE`
      : 'Program Not Found — WALKER PERFORMANCE',
    program?.shortDescription
  );

  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  if (!program) {
    return <NotFound />;
  }

  const programFaqs = getProgramFaqs(program.id);

  return (
    <div className="min-h-screen bg-transparent text-[#F5F5F5]">
      <Navbar />
      <main>
        <ProgramDetailsHero program={program} />
        <ProgramSpecifications program={program} />
        <ProgramBenefits program={program} />
        <ProgramFeatures program={program} />

        {/* Coach Methodology Overview */}
        <section
          aria-labelledby="coach-methodology-heading"
          className="border-b border-[#2A2A2A] bg-transparent py-16 lg:py-20"
        >
          <Container>
            <div className="grid grid-cols-1 items-center gap-8 border border-[#2A2A2A] bg-[#181818] p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <div className="aspect-[3/4] w-full max-w-[240px] overflow-hidden border border-[#2A2A2A] bg-[#0D0D0D]">
                  <ResponsiveImage
                    image={ASSETS.jamesAbout}
                    alt="James Walker, fictional strength and conditioning coach."
                    width={896}
                    height={1200}
                    sizes="(min-width: 1024px) 240px, 240px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-9">
                <SectionLabel>COACH METHODOLOGY</SectionLabel>
                <h2
                  id="coach-methodology-heading"
                  className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl"
                >
                  Designed by {COACH_PROFILE.name} — “{COACH_PROFILE.philosophyQuote}”
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                  Every WALKER PERFORMANCE training system applies{' '}
                  {program.trainingMethodology.toLowerCase()} structured around
                  progressive overload, sustainable weekly adherence, and
                  measurable performance tracking.
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[#A3A3A3]">
                  {COACH_PROFILE.experience} · {COACH_PROFILE.credentialsDisclosure}
                </p>
              </div>
            </div>
          </Container>
        </section>

        <ProgramTestimonial program={program} />
        <Guarantee />

        {/* Program-Specific Filtered FAQ */}
        <section
          aria-labelledby="program-faq-heading"
          className="border-b border-[#2A2A2A] bg-transparent py-20 lg:py-24"
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <SectionLabel>{program.name} FAQ</SectionLabel>
                <SectionHeading id="program-faq-heading" className="mt-3">
                  Questions about {program.name}.
                </SectionHeading>
                <p className="mt-4 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                  Answers tailored to {program.name} training structure,
                  equipment, and purchase terms.
                </p>
              </div>

              <div className="lg:col-span-8">
                <Accordion
                  items={programFaqs}
                  openId={openFaqId}
                  onToggle={(id) =>
                    setOpenFaqId((prev) => (prev === id ? null : id))
                  }
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Final Program Purchase CTA */}
        <section
          aria-labelledby="program-final-cta-heading"
          className="bg-[#D4FF3F] py-16 text-[#0D0D0D] lg:py-20"
        >
          <Container>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D0D0D]/80">
                  {program.editorialNumber} / {program.name} — {program.currency}
                  {program.price} ONE-TIME
                </p>
                <h2
                  id="program-final-cta-heading"
                  className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#0D0D0D] sm:text-5xl lg:text-6xl"
                >
                  PUT STRUCTURE BEHIND YOUR TRAINING.
                </h2>
                <p className="mt-3 text-base font-medium text-[#0D0D0D]/80">
                  {program.accessStatement}.
                </p>
              </div>

              <Button
                to={`/checkout/${program.id}`}
                variant="dark"
                className="w-full sm:w-auto sm:min-w-[240px]"
              >
                <span>Buy {program.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
