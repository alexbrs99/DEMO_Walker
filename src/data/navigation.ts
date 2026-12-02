export interface NavLinkItem {
  label: string;
  href: string;
  sectionId?: string;
}

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: 'Programs', href: '/#programs', sectionId: 'programs' },
  { label: 'About', href: '/#about', sectionId: 'about' },
  { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
];

export const FOOTER_COLUMNS = {
  train: {
    title: 'TRAIN',
    links: [
      { label: 'FOUNDATION', href: '/programs/foundation' },
      { label: 'BUILD', href: '/programs/build' },
      { label: 'PERFORM', href: '/programs/perform' },
      { label: 'All Programs', href: '/#programs', sectionId: 'programs' },
    ],
  },
  company: {
    title: 'COMPANY',
    links: [
      { label: 'About James', href: '/#about', sectionId: 'about' },
      { label: 'Our Philosophy', href: '/#philosophy', sectionId: 'philosophy' },
      { label: "What's Included", href: '/#inside-system', sectionId: 'inside-system' },
      { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
    ],
  },
  supportLegal: {
    title: 'SUPPORT & LEGAL',
    links: [
      { label: 'Customer Support', href: '/support' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Fitness Disclaimer', href: '/fitness-disclaimer' },
    ],
  },
} as const;

export const SOCIAL_PLACEHOLDERS = [
  {
    platform: 'Instagram',
    handle: '@walkerperformance.demo',
    note: 'Illustrative placeholder — no external profile linked',
  },
  {
    platform: 'YouTube',
    handle: 'Walker Performance Demo',
    note: 'Illustrative placeholder — no external channel linked',
  },
] as const;
