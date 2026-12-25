import type { ExperienceItem } from '@/types/portfolio';

/**
 * Co-op experience entries.
 *
 * Intentionally keeping cards clean with company logo, name, role, location,
 * and dates only for now. When you're ready to add details for any term, simply
 * add a `highlights` array (and optional `techStack`) below:
 *
 *   highlights: [
 *     'Describe your impact here.',
 *   ],
 *   techStack: ['TypeScript', 'React'],
 *
 * The ExperienceTimeline component will automatically enable expandable
 * details once `highlights` is non-empty.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'kinaxis',
    company: 'Kinaxis',
    role: 'Software Developer Co-op',
    location: 'Ottawa, ON',
    period: 'May – Aug 2026',
    logoPath: '/logos/kinaxis.svg',
    logoFit: 'wordmark',
    accentColor: '#DE1A2F',
    url: 'https://www.kinaxis.com',
  },
  {
    id: 'distillersr-fall-2025',
    company: 'DistillerSR',
    role: 'Software Engineer Co-op',
    location: 'Ottawa, ON',
    period: 'Sep – Dec 2025',
    logoPath: '/logos/distillersr.png',
    logoFit: 'icon',
    accentColor: '#1B365D',
    url: 'https://www.distillersr.com',
  },
  {
    id: 'distillersr-winter-2025',
    company: 'DistillerSR',
    role: 'Software Engineer Co-op',
    location: 'Ottawa, ON',
    period: 'Jan – Apr 2025',
    logoPath: '/logos/distillersr.png',
    logoFit: 'icon',
    accentColor: '#1B365D',
    url: 'https://www.distillersr.com',
  },
];
