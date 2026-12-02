import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';

interface LegalPageLayoutProps {
  label: string;
  title: string;
  children: ReactNode;
}

export function LegalPageLayout({
  label,
  title,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-transparent text-[#F5F5F5]">
      <Navbar />
      <main className="py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:text-[#D4FF3F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-8 border-b border-[#2A2A2A] pb-6">
              <SectionLabel>{label}</SectionLabel>
              <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-5xl">
                {title}
              </h1>
              <p className="mt-3 border-l-2 border-[#D4FF3F] pl-4 text-xs uppercase tracking-[0.12em] text-[#A3A3A3]">
                Illustrative demonstration documentation — not finalized legal
                or commercial counsel.
              </p>
            </div>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              {children}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
