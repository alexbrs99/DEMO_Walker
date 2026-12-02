import type { Testimonial } from '../../types/testimonial';

interface TestimonialQuoteProps {
  testimonial: Testimonial;
  compact?: boolean;
  className?: string;
}

export function TestimonialQuote({
  testimonial,
  compact = false,
  className = '',
}: TestimonialQuoteProps) {
  return (
    <figure
      className={`border-l-2 border-[#D4FF3F] bg-[#181818]/70 pl-5 pr-5 ${
        compact ? 'py-3.5' : 'py-5'
      } ${className}`}
    >
      <blockquote
        className={`${
          compact ? 'text-sm sm:text-[15px]' : 'text-base sm:text-lg'
        } font-medium leading-relaxed text-[#F5F5F5]`}
      >
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A3A3A3]">
        <span className="font-semibold uppercase tracking-[0.1em] text-[#F5F5F5]">
          {testimonial.customerName}, {testimonial.age} —{' '}
          <span className="text-[#D4FF3F]">{testimonial.programName}</span>
        </span>
        <span className="text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3]">
          {testimonial.disclosure}
        </span>
      </figcaption>
    </figure>
  );
}
