import type { FaqCategoryId, FaqItem } from '../types/faq';
import type { ProgramId } from '../types/program';

export const FAQ_CATEGORIES: { id: FaqCategoryId; label: string }[] = [
  { id: 'programs', label: '01 / THE PROGRAMS' },
  { id: 'training', label: '02 / TRAINING & RESULTS' },
  { id: 'purchase', label: '03 / PURCHASE & ACCESS' },
];

export const FAQ_ITEMS: FaqItem[] = [
  // Category 01 — The Programs
  {
    id: 'which-program',
    category: 'programs',
    categoryLabel: 'The Programs',
    question: 'Which program is right for me?',
    answer:
      "Choose FOUNDATION if you need to build strength and establish consistency. Choose BUILD if you already train but want to prioritize muscle growth. Choose PERFORM if you want to combine strength, endurance and athletic performance. You don't need the most advanced program. You need the right one.",
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 1,
  },
  {
    id: 'different-from-free',
    category: 'programs',
    categoryLabel: 'The Programs',
    question: 'What makes these programs different from free workouts online?',
    answer:
      "A workout tells you what to do today. A training system tells you what to do over the next 8–12 weeks, how to progress and how to adapt when things don't go to plan. That's the difference you're paying for.",
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 2,
  },
  {
    id: 'complete-beginner',
    category: 'programs',
    categoryLabel: 'The Programs',
    question: 'Can I follow a program as a complete beginner?',
    answer:
      'Absolutely. FOUNDATION is specifically designed to help beginners develop confidence, learn the fundamentals and establish a structured training routine without unnecessary complexity.',
    relevantProgramIds: ['foundation'],
    order: 3,
  },
  {
    id: 'personalized',
    category: 'programs',
    categoryLabel: 'The Programs',
    question: 'Are the programs personalized?',
    answer:
      'These are professionally structured, self-guided training systems rather than individual coaching plans. They include progression guidance and, where specified, exercise substitutions to help you adapt your training.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 4,
  },

  // Category 02 — Training & Results
  {
    id: 'time-to-results',
    category: 'training',
    categoryLabel: 'Training & Results',
    question: 'How long will it take to see results?',
    answer:
      'You can start tracking improvements in consistency and training performance from your first week. Physical changes take time and depend on your starting point, nutrition, recovery and adherence. Each program provides an 8–12 week framework for working towards measurable progress.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 5,
  },
  {
    id: 'busy-schedule',
    category: 'training',
    categoryLabel: 'Training & Results',
    question: 'What if I have a busy schedule?',
    answer:
      'The programs are built around 3, 4 or 5 weekly sessions, typically lasting 45–70 minutes, with some variation for endurance training. Choose the schedule you can realistically maintain. Consistency matters more than spending every day in the gym.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 6,
  },
  {
    id: 'miss-workout',
    category: 'training',
    categoryLabel: 'Training & Results',
    question: 'What happens if I miss a workout?',
    answer:
      "Missing a session doesn't mean starting over. Resume your training sequence, allow adequate recovery and adjust your schedule as needed. The objective is long-term progress, not a perfect calendar.",
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 7,
  },
  {
    id: 'gym-membership',
    category: 'training',
    categoryLabel: 'Training & Results',
    question: 'Do I need a gym membership?',
    answer:
      "The programs are designed around standard gym equipment. Where exercise substitutions are included, you'll have alternatives when certain equipment is unavailable. You don't need a specialist performance facility.",
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 8,
  },
  {
    id: 'nutrition-included',
    category: 'training',
    categoryLabel: 'Training & Results',
    question: 'Is nutrition included?',
    answer:
      "Yes. Each program includes nutrition guidance appropriate to its training objectives. You'll learn how to support your training without relying on restrictive diets or unnecessary supplements.",
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 9,
  },
  {
    id: 'supplements-needed',
    category: 'training',
    categoryLabel: 'Training & Results',
    question: 'Do I need to buy supplements?',
    answer:
      'No. Supplements are not required to follow any WALKER PERFORMANCE program. Training, nutrition, recovery and consistency remain the priorities.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 10,
  },

  // Category 03 — Purchase & Access
  {
    id: 'what-paying-for',
    category: 'purchase',
    categoryLabel: 'Purchase & Access',
    question: 'What exactly am I paying for?',
    answer:
      'You are purchasing a complete training system, including structured workouts, progression guidance, relevant nutrition resources and tracking materials. Everything is organized to give your training a clear direction.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 11,
  },
  {
    id: 'monthly-subscription',
    category: 'purchase',
    categoryLabel: 'Purchase & Access',
    question: 'Is this a monthly subscription?',
    answer:
      'No. One payment. No recurring charges. No hidden fees. The program is yours to keep.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 12,
  },
  {
    id: 'how-receive-program',
    category: 'purchase',
    categoryLabel: 'Purchase & Access',
    question: 'How do I receive my program?',
    answer:
      'In the intended production experience, your digital training materials will be available immediately after successful payment. For this prototype, the purchase and delivery process is simulated.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 13,
  },
  {
    id: 'repeat-program',
    category: 'purchase',
    categoryLabel: 'Purchase & Access',
    question: 'Can I repeat the program after completing it?',
    answer:
      'Yes. The intended purchase includes lifetime access to your program materials, allowing you to revisit the training system and apply its progression principles again.',
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 14,
  },
  {
    id: 'not-right-for-me',
    category: 'purchase',
    categoryLabel: 'Purchase & Access',
    question: "What if the program isn't right for me?",
    answer:
      "Our proposed Walker Guarantee gives you 14 days to review the training system. If you're not satisfied with its quality, structure or clarity, you can request a full refund under the guarantee terms. This is an illustrative refund policy for demonstration purposes.",
    relevantProgramIds: ['foundation', 'build', 'perform'],
    order: 15,
  },
];

// Program-specific prioritized FAQ selectors per Section 31 of the brief
const PROGRAM_PRIORITY_FAQ_IDS: Record<ProgramId, string[]> = {
  foundation: [
    'complete-beginner',
    'gym-membership',
    'busy-schedule',
    'miss-workout',
    'nutrition-included',
    'what-paying-for',
    'monthly-subscription',
    'not-right-for-me',
  ],
  build: [
    'different-from-free',
    'time-to-results',
    'busy-schedule',
    'gym-membership',
    'nutrition-included',
    'what-paying-for',
    'repeat-program',
    'not-right-for-me',
  ],
  perform: [
    'which-program',
    'busy-schedule',
    'gym-membership',
    'time-to-results',
    'nutrition-included',
    'what-paying-for',
    'how-receive-program',
    'not-right-for-me',
  ],
};

export function getProgramFaqs(programId: ProgramId): FaqItem[] {
  const priorityIds = PROGRAM_PRIORITY_FAQ_IDS[programId];
  return priorityIds
    .map((id) => FAQ_ITEMS.find((item) => item.id === id))
    .filter((item): item is FaqItem => Boolean(item));
}
