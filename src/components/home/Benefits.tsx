import { Layers, TrendingUp, UserCheck, Zap } from 'lucide-react';
import { TESTIMONIALS_BY_ID } from '../../data/testimonials';
import { TestimonialQuote } from '../testimonials/TestimonialQuote';
import { Container } from '../ui/Container';

const BENEFITS = [
  {
    icon: Layers,
    title: 'Structured Training',
    detail: '8 to 12 weeks mapped out before you step on the gym floor.',
  },
  {
    icon: TrendingUp,
    title: 'Progressive Workouts',
    detail: 'Clear progression rules instead of random daily routines.',
  },
  {
    icon: UserCheck,
    title: 'All Experience Levels',
    detail: 'Dedicated entry, intermediate, and hybrid performance tiers.',
  },
  {
    icon: Zap,
    title: 'Instant Digital Access',
    detail: 'One-time payment. Lifetime access. No recurring subscription.',
  },
] as const;

export function Benefits() {
  const ethanQuote = TESTIMONIALS_BY_ID.T01;

  return (
    <section
      aria-label="Key program benefits"
      className="border-b border-[#2A2A2A] bg-[#181818]/40"
    >
      <Container className="py-8 sm:py-10">
        <div className="grid grid-cols-1 divide-y divide-[#2A2A2A] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 py-4 sm:px-5 sm:py-5 lg:first:pl-0 lg:last:pr-0"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#D4FF3F]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-[#F5F5F5]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {ethanQuote && (
          <div className="mt-4 border-t border-[#2A2A2A] pt-5">
            <TestimonialQuote testimonial={ethanQuote} compact />
          </div>
        )}
      </Container>
    </section>
  );
}
