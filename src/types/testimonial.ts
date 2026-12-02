import type { ProgramId } from './program';

export interface Testimonial {
  id: string;
  customerName: string;
  age: number;
  programId: ProgramId;
  programName: string;
  quote: string;
  objectionAddressed: string;
  placement: string;
  disclosure: string;
}
