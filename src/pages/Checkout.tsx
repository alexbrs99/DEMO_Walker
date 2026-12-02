import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Info, Lock, ShieldCheck } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ASSETS } from '../assets/images';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { getProgramById } from '../data/programs';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import { NotFound } from './NotFound';

export const DEMO_ORDER_STORAGE_KEY = 'wp_demo_order';

export interface DemoOrderRecord {
  orderRef: string;
  programId: string;
  price: number;
  currency: string;
  timestamp: string;
}

export function Checkout() {
  const { programId } = useParams<{ programId: string }>();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const program = getProgramById(programId);

  useDocumentTitle(
    program
      ? `Simulated Checkout: ${program.name} — WALKER PERFORMANCE`
      : 'Checkout Not Found — WALKER PERFORMANCE'
  );

  if (!program) {
    return <NotFound />;
  }

  const handleCompleteDemoPurchase = () => {
    if (isProcessing) return;
    setIsProcessing(true);

    const orderRecord: DemoOrderRecord = {
      orderRef: `WP-${program.id.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      programId: program.id,
      price: program.price,
      currency: program.currency,
      timestamp: new Date().toISOString(),
    };

    try {
      window.sessionStorage.setItem(
        DEMO_ORDER_STORAGE_KEY,
        JSON.stringify(orderRecord)
      );
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }

    navigate(`/confirmation/${program.id}`);
  };

  return (
    <div className="min-h-screen bg-transparent text-[#F5F5F5]">
      <Navbar />
      <main className="py-12 lg:py-20">
        <Container>
          <div className="mb-8">
            <Link
              to={`/programs/${program.id}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:text-[#D4FF3F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to {program.name}</span>
            </Link>
          </div>

          <div className="mb-8 border-b border-[#2A2A2A] pb-6">
            <SectionLabel>SIMULATED CHECKOUT</SectionLabel>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-5xl">
              Review your selected training system.
            </h1>
          </div>

          {/* Transparent Demo Notice */}
          <div
            role="note"
            className="mb-8 flex items-start gap-3.5 border border-[#D4FF3F]/50 bg-[#D4FF3F]/10 p-4 sm:p-5"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#D4FF3F]" aria-hidden="true" />
            <div className="text-sm text-[#F5F5F5]">
              <p className="font-semibold">
                This is a demonstration checkout. No real payment will be
                processed and no personal information is required.
              </p>
              <p className="mt-1 text-xs text-[#A3A3A3]">
                No card details, billing addresses, or email inputs are
                collected in this frontend-only prototype.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Selected Program Summary (7 cols) */}
            <section
              aria-labelledby="selected-program-heading"
              className="border border-[#2A2A2A] bg-[#181818] p-6 sm:p-8 lg:col-span-7"
            >
              <h2
                id="selected-program-heading"
                className="text-xs font-bold uppercase tracking-[0.16em] text-[#A3A3A3]"
              >
                Selected Program
              </h2>

              <div className="mt-5 flex flex-col gap-6 border-b border-[#2A2A2A] pb-6 sm:flex-row">
                <div className="aspect-[3/4] w-28 shrink-0 overflow-hidden border border-[#2A2A2A] bg-[#0D0D0D]">
                  <ResponsiveImage
                    image={ASSETS.programs[program.id]}
                    alt={program.imageAlt}
                    width={896}
                    height={1200}
                    sizes="112px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
                    {program.editorialNumber} / {program.experienceLevel}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-[#F5F5F5]">
                    {program.displayName}
                  </h3>
                  <p className="mt-1 text-sm text-[#A3A3A3]">{program.tagline}</p>

                  <dl className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="text-[#A3A3A3]">Duration</dt>
                      <dd className="mt-0.5 font-semibold text-[#F5F5F5]">
                        {program.durationWeeks} weeks
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#A3A3A3]">Frequency</dt>
                      <dd className="mt-0.5 font-semibold text-[#F5F5F5]">
                        {program.sessionsPerWeek} sessions/wk
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#A3A3A3]">Session Length</dt>
                      <dd className="mt-0.5 font-semibold text-[#F5F5F5]">
                        {program.sessionDuration}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5F5F5]">
                  Included Deliverables (Intended Production Access)
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {program.cardFeatures.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#A3A3A3]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D4FF3F]"
                        aria-hidden="true"
                      />
                      <span className="text-[#F5F5F5]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Right Column: Order Summary & Demo Action (5 cols) */}
            <aside
              aria-labelledby="order-summary-heading"
              className="border border-[#2A2A2A] bg-[#181818] p-6 sm:p-8 lg:col-span-5"
            >
              <h2
                id="order-summary-heading"
                className="text-xs font-bold uppercase tracking-[0.16em] text-[#A3A3A3]"
              >
                Order Summary
              </h2>

              <dl className="mt-5 space-y-3 border-b border-[#2A2A2A] pb-5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#A3A3A3]">{program.displayName} System</dt>
                  <dd className="font-semibold text-[#F5F5F5]">
                    {program.currency}
                    {program.price}.00
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#A3A3A3]">Subtotal</dt>
                  <dd className="font-semibold text-[#F5F5F5]">
                    {program.currency}
                    {program.price}.00
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#A3A3A3]">Additional or recurring fees</dt>
                  <dd className="font-semibold text-[#F5F5F5]">£0.00</dd>
                </div>
              </dl>

              <div className="flex items-baseline justify-between py-5">
                <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#F5F5F5]">
                  Total (One-time)
                </span>
                <span className="font-display text-4xl font-extrabold text-[#D4FF3F]">
                  {program.currency}
                  {program.price}.00
                </span>
              </div>

              <Button
                variant="primary"
                fullWidth
                disabled={isProcessing}
                onClick={handleCompleteDemoPurchase}
              >
                <span>
                  {isProcessing ? 'Completing Demo...' : 'Complete Demo Purchase'}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <p className="mt-3 text-center text-xs text-[#A3A3A3]">
                Simulated action only — no payment will be charged.
              </p>

              <div className="mt-6 space-y-2.5 border-t border-[#2A2A2A] pt-5 text-xs text-[#A3A3A3]">
                <p className="flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#D4FF3F]" aria-hidden="true" />
                  <span>No subscription · Pay once, keep the system (demo terms)</span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck
                    className="h-3.5 w-3.5 shrink-0 text-[#D4FF3F]"
                    aria-hidden="true"
                  />
                  <span>Proposed 14-day money-back guarantee</span>
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
