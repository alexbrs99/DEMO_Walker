import type { ProgramId } from './program';

export interface MetricEntry {
  label: string;
  value: string;
}

export interface Transformation {
  id: string;
  customerName: string;
  customerAge: number;
  occupation: string;
  programId: ProgramId;
  programName: string;
  duration: string;
  trainingFrequency: string;
  headline: string;
  beforeMetrics: MetricEntry[];
  afterMetrics: MetricEntry[];
  featuredResults: string[];
  story: string;
  featuredQuotation?: string;
  objectionAddressed: string;
  ctaLabel: string;
  disclosure: string;
  beforeLabel: string;
  afterLabel: string;
}
