export type ProgramId = 'foundation' | 'build' | 'perform';

export interface ProgramBenefit {
  title: string;
  description: string;
}

export interface ProgramSamplePreview {
  header: string;
  badge: string;
  workoutTitle: string;
  sampleExercise: string;
  sampleDetail: string;
  lockedRows: string[];
  footerNote: string;
}

export interface Program {
  id: ProgramId;
  slug: string;
  name: string;
  displayName: string;
  editorialNumber: string;
  experienceLevel: string;
  price: number;
  currency: string;
  weeklyEquivalent: string;
  durationWeeks: number;
  sessionsPerWeek: number;
  sessionDuration: string;
  trainingMethodology: string;
  primaryObjective: string;
  mainIncludedResources: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  primaryBenefit: string;
  targetAudience: string[];
  painPoints: string[];
  benefits: ProgramBenefit[];
  cardFeatures: string[];
  features: string[];
  equipmentRequirements: string;
  nutritionGuidance: string;
  exerciseSubstitutionIncluded: boolean;
  imageAlt: string;
  featured: boolean;
  featuredLabel?: string;
  guaranteeStatement: string;
  accessStatement: string;
  samplePreview: ProgramSamplePreview;
}
