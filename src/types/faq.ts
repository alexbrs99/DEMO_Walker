import type { ProgramId } from './program';

export type FaqCategoryId = 'programs' | 'training' | 'purchase';

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  categoryLabel: string;
  question: string;
  answer: string;
  relevantProgramIds: ProgramId[];
  order: number;
}
