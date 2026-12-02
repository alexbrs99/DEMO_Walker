import type { Testimonial } from '../types/testimonial';
import type { ProgramId } from '../types/program';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'T01',
    customerName: 'Ethan R.',
    age: 24,
    programId: 'foundation',
    programName: 'FOUNDATION',
    quote: "The first program I've actually finished.",
    objectionAddressed: 'Lack of consistency and fear of abandoning another program',
    placement: 'Homepage Benefits strip & FOUNDATION Benefits',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T02',
    customerName: 'Jack M.',
    age: 31,
    programId: 'build',
    programName: 'BUILD',
    quote: "I stopped changing my routine every two weeks. That's when things started changing.",
    objectionAddressed: 'Constantly changing routines and inconsistent progress',
    placement: 'Homepage Program Collection overview & BUILD Problems Addressed',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T03',
    customerName: 'Adam T.',
    age: 28,
    programId: 'build',
    programName: 'BUILD',
    quote: "Better structure than anything I'd put together myself.",
    objectionAddressed: 'Belief that the customer can create an equally effective program independently',
    placement: 'Homepage Inside the System preview & BUILD Preview',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T04',
    customerName: 'Ryan C.',
    age: 36,
    programId: 'perform',
    programName: 'PERFORM',
    quote: "Finally, a training plan that doesn't make me choose between strength and endurance.",
    objectionAddressed: 'Concern about combining strength and endurance training',
    placement: 'PERFORM Who This Program Is For / Benefits',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T05',
    customerName: 'Thomas B.',
    age: 32,
    programId: 'foundation',
    programName: 'FOUNDATION',
    quote: 'Three sessions a week. No wasted time. Exactly what I needed.',
    objectionAddressed: 'Lack of time and a busy schedule',
    placement: 'FOUNDATION Specifications',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T06',
    customerName: 'Liam H.',
    age: 26,
    programId: 'build',
    programName: 'BUILD',
    quote: 'The progression system alone made it worth it.',
    objectionAddressed: 'Price and perceived product value',
    placement: 'BUILD Purchase CTA reassurance',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T07',
    customerName: 'Alex W.',
    age: 38,
    programId: 'perform',
    programName: 'PERFORM',
    quote: "I'm training for performance now, not just appearances.",
    objectionAddressed: 'Desire for meaningful athletic development beyond aesthetics',
    placement: 'PERFORM Purchase CTA reassurance',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T08',
    customerName: 'Ben S.',
    age: 29,
    programId: 'build',
    programName: 'BUILD',
    quote: "I'd spent more money on supplements that did less for me.",
    objectionAddressed: 'Price and return on investment',
    placement: 'Homepage Program Comparison & BUILD Specs',
    disclosure: 'Fictional demo testimonial',
  },
  {
    id: 'T09',
    customerName: 'Chris D.',
    age: 34,
    programId: 'foundation',
    programName: 'FOUNDATION',
    quote: "I don't have to think about training anymore. I just have to do it.",
    objectionAddressed: 'Information overload and training complexity',
    placement: 'FOUNDATION Purchase CTA reassurance',
    disclosure: 'Fictional demo testimonial',
  },
];

export const TESTIMONIALS_BY_ID: Record<string, Testimonial> = Object.fromEntries(
  TESTIMONIALS.map((t) => [t.id, t])
);

export function getTestimonialsByProgramId(programId: ProgramId): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.programId === programId);
}
