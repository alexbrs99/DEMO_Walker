import { ASSETS } from '../../assets/images';
import { BRAND } from '../../data/brand';
import { Container } from '../ui/Container';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-label="Training philosophy"
      className="relative overflow-hidden border-b border-[#2A2A2A] bg-[#0D0D0D]"
    >
      <div className="relative flex min-h-[380px] items-center sm:min-h-[460px] lg:min-h-[520px]">
        <ResponsiveImage
          image={ASSETS.philosophyGym}
          alt="Calibrated matte-black weight plates and steel barbell in dramatic industrial gym lighting."
          width={1376}
          height={768}
          sizes="100vw"
          pictureClassName="absolute inset-0 h-full w-full"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-[#0D0D0D]/60"
        />

        <Container className="relative z-10 py-16">
          <div className="max-w-3xl">
            <div className="mb-4 h-0.5 w-12 bg-[#D4FF3F]" aria-hidden="true" />
            <h2 className="font-display text-6xl font-extrabold uppercase leading-[0.9] tracking-tight text-[#F5F5F5] sm:text-7xl lg:text-8xl">
              {BRAND.statement}
            </h2>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#D4FF3F] sm:text-base">
              {BRAND.statementSubcopy}
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}
