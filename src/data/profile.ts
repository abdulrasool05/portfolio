import type { ProfileData } from '@/types/portfolio';

export const profile: ProfileData = {
  name: 'Abdul Rafay Rasool',
  firstName: 'Abdul',
  headline: 'Software Engineering at the University of Ottawa',
  subheadline:
    'I build clean, dependable web applications, backend systems, and data-driven tools.',
  about: [
    'I’m a 4th-year student with a strong foundation in data structures, algorithms, and system design. I have a year of industry experience across 3 SWE internships at enterprise SaaS companies, shipping full-stack features, building developer tools, and improving system reliability. Outside of work, I’m usually building practical projects, playing soccer, or on the tennis court.',
  ],
  location: 'Ottawa, ON',
  email: 'araso012@uottawa.ca',
  portraitPath: '/images/abdul.jpg',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@abdulrasool05',
      href: 'https://github.com/abdulrasool05',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/abdul-rasool',
      href: 'https://www.linkedin.com/in/abdul-rasool/',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'araso012@uottawa.ca',
      href: 'mailto:araso012@uottawa.ca',
      external: false,
    },
  ],
  education: {
    school: 'University of Ottawa',
    degree: 'B.A.Sc. Software Engineering (Co-op)',
    period: 'Sep 2023 – Present',
    expectedGraduation: 'Expected Graduation: Fall 2027',
    location: 'Ottawa, ON',
    logoLightPath: '/logos/uottawa.png',
    logoDarkPath: '/logos/uottawa-white.png',
    cgpa: '3.97 / 4.0 CGPA',
    honors: "Dean's Honour List",
  },
};
