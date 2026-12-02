import type { Transformation } from '../types/transformation';
import type { ProgramId } from '../types/program';

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'daniel-mitchell',
    customerName: 'Daniel Mitchell',
    customerAge: 27,
    occupation: 'Software Developer',
    programId: 'foundation',
    programName: 'FOUNDATION',
    duration: '8 weeks',
    trainingFrequency: '3 sessions per week',
    headline: 'From showing up to showing progress.',
    beforeMetrics: [
      { label: 'Body weight', value: '91.2 kg' },
      { label: 'Waist circumference', value: '96 cm' },
      { label: 'Bench press (5 reps)', value: '50 kg' },
    ],
    afterMetrics: [
      { label: 'Body weight', value: '87 kg' },
      { label: 'Waist circumference', value: '90 cm' },
      { label: 'Bench press (5 reps)', value: '65 kg' },
    ],
    featuredResults: [
      '−4.2 kg body weight',
      '+15 kg bench press improvement',
      '23 out of 24 sessions completed',
    ],
    story:
      "I'd been going to the gym for almost a year without really knowing what I was doing. Every week was different. FOUNDATION gave me a reason to walk into the gym and a clear objective for every session. For the first time, I could actually see progress.",
    objectionAddressed: 'Lack of training structure, confidence, and consistency',
    ctaLabel: 'Explore FOUNDATION',
    disclosure: 'Illustrative transformation · Fictional customer · Styled placeholder',
    beforeLabel: 'BEFORE · WEEK 01',
    afterLabel: 'AFTER · WEEK 08',
  },
  {
    id: 'oliver-bennett',
    customerName: 'Oliver Bennett',
    customerAge: 29,
    occupation: 'Sales Executive',
    programId: 'build',
    programName: 'BUILD',
    duration: '12 weeks',
    trainingFrequency: '4 sessions per week',
    headline: 'Twelve weeks. A different standard.',
    beforeMetrics: [
      { label: 'Body weight', value: '77.4 kg' },
      { label: 'Bench press (5 reps)', value: '75 kg' },
      { label: 'Arm circumference', value: '35 cm' },
    ],
    afterMetrics: [
      { label: 'Body weight', value: '80.6 kg' },
      { label: 'Bench press (5 reps)', value: '95 kg' },
      { label: 'Arm circumference', value: '37 cm' },
    ],
    featuredResults: [
      '+3.2 kg body weight',
      '+20 kg bench press improvement',
      '+2 cm arm circumference',
    ],
    story:
      "I wasn't a beginner. I knew the exercises, understood nutrition and trained consistently. But I'd been stuck lifting the same weights for months. BUILD gave me the progression system I was missing. I didn't need more motivation. I needed a better plan.",
    featuredQuotation: "I didn't need more motivation. I needed a better plan.",
    objectionAddressed: 'Experienced lifters who believe they already know enough but have stalled',
    ctaLabel: 'Explore BUILD',
    disclosure: 'Illustrative transformation · Fictional customer · Styled placeholder',
    beforeLabel: 'BEFORE · WEEK 01',
    afterLabel: 'AFTER · WEEK 12',
  },
  {
    id: 'marcus-hayes',
    customerName: 'Marcus Hayes',
    customerAge: 34,
    occupation: 'Operations Manager',
    programId: 'perform',
    programName: 'PERFORM',
    duration: '12 weeks',
    trainingFrequency: '5 sessions per week',
    headline: "Strong wasn't enough anymore.",
    beforeMetrics: [
      { label: 'Body weight', value: '89.5 kg' },
      { label: '5K running time', value: '27:40' },
      { label: 'Squat (5 reps)', value: '110 kg' },
    ],
    afterMetrics: [
      { label: 'Body weight', value: '86.3 kg' },
      { label: '5K running time', value: '24:05' },
      { label: 'Squat (5 reps)', value: '125 kg' },
    ],
    featuredResults: [
      '−3.2 kg body weight',
      '3 minutes and 35 seconds faster over 5K',
      '+15 kg squat improvement',
    ],
    story:
      "I spent years getting stronger but couldn't run a decent 5K. I wanted to be more than someone who looked fit. PERFORM helped me balance lifting and conditioning without feeling like I had to sacrifice one for the other.",
    objectionAddressed: 'Concern that endurance training and strength development cannot be combined effectively',
    ctaLabel: 'Explore PERFORM',
    disclosure: 'Illustrative transformation · Fictional customer · Styled placeholder',
    beforeLabel: 'BEFORE · WEEK 01',
    afterLabel: 'AFTER · WEEK 12',
  },
];

// Oliver Bennett (BUILD flagship) is featured initially (index 1)
export const INITIAL_TRANSFORMATION_INDEX = 1;

export function getTransformationByProgramId(programId: ProgramId): Transformation | undefined {
  return TRANSFORMATIONS.find((t) => t.programId === programId);
}
