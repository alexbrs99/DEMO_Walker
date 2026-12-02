import { ArrowRight } from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useDocumentTitle } from '../utils/useDocumentTitle';

export function NotFound() {
  useDocumentTitle('Page Not Found — WALKER PERFORMANCE');

  return (
    <div className="min-h-screen bg-transparent text-[#F5F5F5]">
      <Navbar />
      <main className="py-24 lg:py-32">
        <Container>
          <div className="max-w-xl border border-[#2A2A2A] bg-[#181818] p-8 sm:p-10">
            <SectionLabel>404 / NOT FOUND</SectionLabel>
            <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-5xl">
              Page not found.
            </h1>
            <p className="mt-4 text-base text-[#A3A3A3]">
              The route or program you requested does not exist. Return to the
              homepage or browse the three available training systems.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/" variant="primary">
                <span>Back to Home</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button to="/#programs" variant="secondary">
                <span>Explore Programs</span>
              </Button>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
