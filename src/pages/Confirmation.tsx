import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ASSETS } from '../assets/images';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { getProgramById } from '../data/programs';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import { DEMO_ORDER_STORAGE_KEY, type DemoOrderRecord } from './Checkout';
import { NotFound } from './NotFound';

function getStoredOrderRef(programId: string): string {
  try {
    const raw = window.sessionStorage.getItem(DEMO_ORDER_STORAGE_KEY);
    if (!raw) return `WP-${programId.slice(0, 3).toUpperCase()}-DEMO`;
    const parsed = JSON.parse(raw) as Partial<DemoOrderRecord>;
    if (parsed.programId === programId && parsed.orderRef) {
      return parsed.orderRef;
    }
  } catch {
    // Fallback below
  }
  return `WP-${programId.slice(0, 3).toUpperCase()}-DEMO`;
}

export function Confirmation() {
  const { programId } = useParams<{ programId: string }>();
  const program = getProgramById(programId);

  useDocumentTitle(
    program
      ? `Order Confirmation: ${program.name} — WALKER PERFORMANCE`
      : 'Confirmation Not Found — WALKER PERFORMANCE'
  );

  if (!program) {
    return <NotFound />;
  }

  const orderRef = getStoredOrderRef(program.id);

  return (
    <div className="min-h-screen bg-transparent text-[#F5F5F5]">
      <Navbar />
      <main className="py-14 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl border border-[#2A2A2A] bg-[#181818] p-6 sm:p-10 lg:p-12">
            <div className="flex items-center gap-3">
              <CheckCircle2
                className="h-6 w-6 shrink-0 text-[#D4FF3F]"
                aria-hidden="true"
              />
              <SectionLabel>SIMULATED ORDER CONFIRMATION</SectionLabel>
            </div>

            <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              YOU'RE READY TO GET TO WORK.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              Your training system has been selected. In the production
              experience, your program materials would now be available.
            </p>

            {/* Clear Simulation Disclosure */}
            <div
              role="note"
              className="mt-6 flex items-start gap-3 border border-[#D4FF3F]/50 bg-[#D4FF3F]/10 p-4 text-sm"
            >
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[#D4FF3F]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#F5F5F5]">
                  This transaction was simulated. No payment was processed.
                </p>
                <p className="mt-1 text-xs text-[#A3A3A3]">
                  No real digital downloads are delivered by this frontend
                  demonstration prototype.
                </p>
              </div>
            </div>

            {/* Selected Program Card & Order Summary */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#2A2A2A] py-8 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-4">
                <div className="aspect-[3/4] w-36 overflow-hidden border border-[#2A2A2A] bg-[#0D0D0D] sm:w-full">
                  <ResponsiveImage
                    image={ASSETS.programs[program.id]}
                    alt={program.imageAlt}
                    width={896}
                    height={1200}
                    sizes="(min-width: 640px) 224px, 144px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="sm:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
                  {program.editorialNumber} / {program.experienceLevel}
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold uppercase text-[#F5F5F5]">
                  {program.displayName}
                </h2>
                <p className="mt-1 text-sm text-[#A3A3A3]">{program.tagline}</p>

                <dl className="mt-5 space-y-2.5 border-t border-[#2A2A2A] pt-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#A3A3A3]">Demo Reference</dt>
                    <dd className="font-mono text-xs font-semibold text-[#F5F5F5]">
                      {orderRef}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#A3A3A3]">Confirmation Status</dt>
                    <dd className="font-semibold text-[#D4FF3F]">
                      Demo Complete (Simulated)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#A3A3A3]">Simulated Amount</dt>
                    <dd className="font-bold text-[#F5F5F5]">
                      {program.currency}
                      {program.price}.00 (One-time)
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/" variant="primary" className="w-full sm:w-auto">
                <span>Return to Homepage</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                to="/#programs"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <span>View All Programs</span>
              </Button>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
