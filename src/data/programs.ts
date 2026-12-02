import type { Program, ProgramId } from '../types/program';

export const PROGRAMS: Program[] = [
  {
    id: 'foundation',
    slug: 'foundation',
    name: 'FOUNDATION',
    displayName: 'FOUNDATION.',
    editorialNumber: '01',
    experienceLevel: 'Beginner',
    price: 49,
    currency: '£',
    weeklyEquivalent: 'Approx. £6.13 per program week (one-time payment)',
    durationWeeks: 8,
    sessionsPerWeek: 3,
    sessionDuration: '45–60 min',
    trainingMethodology: 'Full-body strength training',
    primaryObjective: 'Strength fundamentals & training consistency',
    mainIncludedResources: '8-week plan, progression guide, essential nutrition framework, tracker',
    tagline: 'Build strength. Master the fundamentals.',
    shortDescription:
      'Stop trying to figure everything out on your own. FOUNDATION gives you the structure, direction and confidence to build strength and establish habits that last.',
    fullDescription:
      'Built for individuals who are new to structured training or returning after inconsistent stretches. FOUNDATION removes gym uncertainty with three purposeful full-body sessions each week, clear progressive overload rules, and practical nutrition principles you can actually sustain.',
    primaryBenefit: 'Walk into the gym knowing exactly what to do and how to progress.',
    targetAudience: [
      'Individuals new to structured gym training',
      'Lifters who have repeatedly started and stopped routines',
      'People who lack confidence selecting exercises and weights',
      'Busy professionals or students needing a realistic 3-day schedule',
      'Anyone wanting to build baseline strength and lasting habits',
    ],
    painPoints: [
      'Walking into the gym without a clear plan',
      'Feeling overwhelmed by conflicting workout advice online',
      'Starting programs and abandoning them after two weeks',
      'Not knowing when to add weight or increase repetitions',
    ],
    benefits: [
      {
        title: 'Structured training plan',
        description: 'Walk into the gym knowing exactly what to do.',
      },
      {
        title: 'Progressive overload framework',
        description: 'Know when to increase the weight and when to hold back.',
      },
      {
        title: 'Manageable weekly schedule',
        description: 'Build your training around your life, not your life around your training.',
      },
      {
        title: 'Essential nutrition framework',
        description: 'Fuel your progress without letting food control your life.',
      },
      {
        title: 'Progress tracking system',
        description: 'See measurable progress instead of relying on guesswork.',
      },
      {
        title: 'Lifetime access',
        description: 'Pay once. Keep the system.',
      },
    ],
    cardFeatures: [
      '8-week training system',
      '3 sessions per week',
      'Structured strength progression',
      'Essential nutrition framework',
      'Progress tracking system',
    ],
    features: [
      '8-week structured training system',
      '3 training sessions per week',
      'Full-body training framework',
      'Strength progression system',
      'Progressive overload guidance',
      'Exercise instructions',
      'Essential nutrition framework and basic guidelines',
      'Training and progress tracking materials',
      'Guidance for building consistent training habits',
      'Lifetime access to purchased program materials',
    ],
    equipmentRequirements:
      'Standard gym equipment appropriate for full-body strength training (barbells, dumbbells, cable/lat stations, and standard benches).',
    nutritionGuidance:
      'Includes an essential nutrition framework covering protein targets, practical meal structure, and sustainable habits without restrictive dieting.',
    exerciseSubstitutionIncluded: false,
    imageAlt:
      'Trainee performing a controlled barbell back squat inside a dark industrial gym squat rack for the FOUNDATION strength program.',
    featured: false,
    guaranteeStatement: '14-day money-back guarantee (proposed demo terms)',
    accessStatement: 'Intended instant digital access · One-time payment · Lifetime access',
    samplePreview: {
      header: 'FOUNDATION / WEEK 01',
      badge: 'PREVIEW',
      workoutTitle: 'FULL BODY A',
      sampleExercise: 'Barbell Back Squat',
      sampleDetail: '3 × 6–8 · Rest 2–3 min · Controlled eccentric',
      lockedRows: [
        'Primary Horizontal Press — Included in full system',
        'Upper Back Pull Pattern — Included in full system',
        'Posterior Chain & Core Sequence — Included in full system',
      ],
      footerNote: 'Full 8-week training system included with FOUNDATION.',
    },
  },
  {
    id: 'build',
    slug: 'build',
    name: 'BUILD',
    displayName: 'BUILD.',
    editorialNumber: '02',
    experienceLevel: 'Intermediate',
    price: 89,
    currency: '£',
    weeklyEquivalent: 'Approx. £7.42 per program week (one-time payment)',
    durationWeeks: 12,
    sessionsPerWeek: 4,
    sessionDuration: '50–70 min',
    trainingMethodology: 'Upper/lower hypertrophy training',
    primaryObjective: 'Muscle growth & breaking training plateaus',
    mainIncludedResources: '12-week upper/lower plan, overload protocols, nutrition guide, substitution library, tracker',
    tagline: 'Build muscle. Break through plateaus.',
    shortDescription:
      'You already know how to train. Now give your training direction. BUILD is designed to replace random effort with a structured approach to muscle growth.',
    fullDescription:
      'Designed for lifters who already train consistently but have hit a wall. BUILD organizes 12 weeks of upper/lower hypertrophy programming around clear volume management, progression protocols, equipment substitutions, and muscle-building nutrition.',
    primaryBenefit:
      'Stop repeating the same workouts without seeing progress. Follow a system designed around progressive muscle development.',
    targetAudience: [
      'Intermediate lifters familiar with core gym movements',
      'Consistent trainees who have stalled in strength or muscle size',
      'Lifters who switch routines too often without tracking progression',
      'Individuals training 4 days per week seeking purposeful physique development',
      'Trainees who want effective hypertrophy structure without unnecessary complexity',
    ],
    painPoints: [
      'Lifting the same weights month after month',
      'Program-hopping every few weeks out of boredom or frustration',
      'Random exercise selection with no cohesive progression logic',
      'Losing workout momentum when a machine or bench is occupied',
    ],
    benefits: [
      {
        title: 'Clear training methodology',
        description: 'Know what to train, how to progress and what to focus on next.',
      },
      {
        title: 'Progressive overload framework',
        description: 'Know when to increase the weight and when to hold back.',
      },
      {
        title: 'Exercise substitutions',
        description: 'Never let unavailable equipment ruin your workout.',
      },
      {
        title: 'Nutrition framework',
        description: 'Fuel your progress without letting food control your life.',
      },
      {
        title: 'Progress tracking system',
        description: 'See measurable progress instead of relying on guesswork.',
      },
      {
        title: 'Lifetime access',
        description: 'Pay once. Keep the system.',
      },
    ],
    cardFeatures: [
      '12-week hypertrophy system',
      '4 sessions per week',
      'Advanced progression framework',
      'Muscle-building nutrition guide',
      'Exercise substitution library',
    ],
    features: [
      '12-week hypertrophy training system',
      '4 training sessions per week',
      'Structured upper/lower training methodology',
      'Advanced progression framework',
      'Progressive overload protocols',
      'Muscle-building nutrition guide',
      'Exercise instruction and video placeholders',
      'Exercise substitution library',
      'Training and progress tracking materials',
      'Guidance for adapting exercises to available equipment',
      'Lifetime access to purchased program materials',
    ],
    equipmentRequirements:
      'Standard gym equipment, including dumbbells, barbells, benches, machines, or suitable exercise substitutions included in the library.',
    nutritionGuidance:
      'Includes a muscle-building nutrition guide focused on controlled energy intake, protein distribution, and consistent recovery fueling.',
    exerciseSubstitutionIncluded: true,
    imageAlt:
      'Intermediate lifter performing heavy incline dumbbell presses in a dark industrial gym for the BUILD hypertrophy program.',
    featured: true,
    featuredLabel: '02 / FLAGSHIP PROGRAM',
    guaranteeStatement: '14-day money-back guarantee (proposed demo terms)',
    accessStatement: 'Intended instant digital access · One-time payment · Lifetime access',
    samplePreview: {
      header: 'BUILD / WEEK 01',
      badge: 'PREVIEW',
      workoutTitle: 'UPPER BODY A',
      sampleExercise: 'Incline Dumbbell Press',
      sampleDetail: '3 × 8–10 · Controlled tempo · 1–2 RIR target',
      lockedRows: [
        'Primary Vertical / Horizontal Pull — Included in full system',
        'Secondary Chest & Deltoid Volume — Included in full system',
        'Arm Specialization & Progression Log — Included in full system',
      ],
      footerNote: 'Full training system included with BUILD.',
    },
  },
  {
    id: 'perform',
    slug: 'perform',
    name: 'PERFORM',
    displayName: 'PERFORM.',
    editorialNumber: '03',
    experienceLevel: 'Experienced',
    price: 119,
    currency: '£',
    weeklyEquivalent: 'Approx. £9.92 per program week (one-time payment)',
    durationWeeks: 12,
    sessionsPerWeek: 5,
    sessionDuration: '50–70 min (varies for endurance)',
    trainingMethodology: 'Hybrid strength and conditioning',
    primaryObjective: 'Combined strength, endurance & athletic capacity',
    mainIncludedResources: '12-week hybrid plan, conditioning blocks, mobility/recovery protocols, substitutions, tracker',
    tagline: 'Become stronger, faster and more capable.',
    shortDescription:
      'Strength is only part of the equation. PERFORM combines lifting, conditioning and recovery into a structured system designed for individuals who want to become more capable.',
    fullDescription:
      'Built for experienced trainees who refuse to trade cardiovascular capacity for barbell strength. PERFORM balances five weekly sessions across heavy strength work, structured conditioning, mobility routines, and recovery protocols.',
    primaryBenefit: 'Develop a physique that performs as well as it looks.',
    targetAudience: [
      'Experienced lifters with a solid strength training background',
      'Athletes wanting to build cardiovascular endurance alongside strength',
      'Trainees tired of choosing between lifting heavy and running well',
      'Dedicated individuals ready for 5 structured sessions per week',
      'People prioritizing real-world athletic capability and work capacity',
    ],
    painPoints: [
      'High strength numbers paired with poor cardiovascular conditioning',
      'Burning out when trying to program lifting and running together',
      'Neglecting mobility and recovery until stiffness limits performance',
      'Lack of unified progression across both strength and endurance',
    ],
    benefits: [
      {
        title: 'Clear training methodology',
        description: 'Know what to train, how to progress and what to focus on next.',
      },
      {
        title: 'Recovery protocols',
        description: 'Make the work you put in count.',
      },
      {
        title: 'Exercise substitutions',
        description: 'Never let unavailable equipment ruin your workout.',
      },
      {
        title: 'Performance tracking system',
        description: 'See measurable progress instead of relying on guesswork.',
      },
      {
        title: 'Nutrition framework',
        description: 'Fuel your progress without letting food control your life.',
      },
      {
        title: 'Lifetime access',
        description: 'Pay once. Keep the system.',
      },
    ],
    cardFeatures: [
      '12-week hybrid training system',
      '5 sessions per week',
      'Strength and endurance framework',
      'Recovery and mobility protocols',
      'Performance tracking system',
    ],
    features: [
      '12-week hybrid training system',
      '5 training sessions per week',
      'Strength and conditioning framework',
      'Endurance development',
      'Performance progression system',
      'Mobility routines',
      'Recovery protocols',
      'General performance nutrition guidance',
      'Exercise substitutions',
      'Performance tracking materials',
      'Lifetime access to purchased program materials',
    ],
    equipmentRequirements:
      'Standard strength training equipment and access to suitable conditioning or endurance training options (track, road, ergometer, or sled turf).',
    nutritionGuidance:
      'Includes general performance nutrition guidance tailored to supporting higher training output across strength and conditioning days.',
    exerciseSubstitutionIncluded: true,
    imageAlt:
      'Experienced athlete pushing a weighted black prowler sled across dark gym turf for the PERFORM hybrid conditioning program.',
    featured: false,
    guaranteeStatement: '14-day money-back guarantee (proposed demo terms)',
    accessStatement: 'Intended instant digital access · One-time payment · Lifetime access',
    samplePreview: {
      header: 'PERFORM / WEEK 01',
      badge: 'PREVIEW',
      workoutTitle: 'STRENGTH + CONDITIONING A',
      sampleExercise: 'Barbell Back Squat + Threshold Conditioning',
      sampleDetail: '4 × 5 Squat · Followed by structured zone intervals',
      lockedRows: [
        'Unilateral Power & Hinge Pairing — Included in full system',
        'Aerobic Capacity & Pacing Block — Included in full system',
        'Post-Session Mobility & Recovery Protocol — Included in full system',
      ],
      footerNote: 'Full 12-week hybrid system included with PERFORM.',
    },
  },
];

export const PROGRAMS_BY_ID: Record<ProgramId, Program> = {
  foundation: PROGRAMS[0],
  build: PROGRAMS[1],
  perform: PROGRAMS[2],
};

export function getProgramById(id?: string): Program | undefined {
  if (!id) return undefined;
  const normalized = id.toLowerCase();
  if (normalized === 'foundation' || normalized === 'build' || normalized === 'perform') {
    return PROGRAMS_BY_ID[normalized];
  }
  return undefined;
}
