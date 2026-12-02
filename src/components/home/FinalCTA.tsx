import { ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BRAND } from '../../data/brand';
import { navigateToHomeSection } from '../../utils/navigation';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function FinalCTA() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#D4FF3F] py-20 text-[#0D0D0D] lg:py-24"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2
              id="final-cta-heading"
              className="font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#0D0D0D] sm:text-6xl lg:text-7xl"
            >
              {BRAND.finalCtaHeadline}
            </h2>
            <p className="mt-4 text-lg font-medium text-[#0D0D0D]/80 sm:text-xl">
              {BRAND.finalCtaCopy}
            </p>
          </div>

          <Button
            variant="dark"
            onClick={() => navigateToHomeSection(pathname, navigate, 'programs')}
            className="w-full sm:w-auto"
          >
            <span>{BRAND.finalCtaButton}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </Container>
    </section>
  );
}
