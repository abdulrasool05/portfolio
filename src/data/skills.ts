import type { SkillCategory } from '@/types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: [
      'Java',
      'C++',
      'Kotlin',
      'Python',
      'TypeScript',
      'JavaScript',
      'HTML/CSS',
      'SQL',
      'PHP',
      'GraphQL',
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Databases',
    items: [
      'Spring Boot',
      'React',
      'Angular',
      'Laravel',
      'PostgreSQL',
      'MySQL',
      'Jest',
      'Playwright',
      'JUnit',
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    items: [
      'Git',
      'Docker',
      'Bitbucket',
      'Jira',
      'GitHub Copilot',
      'MySQL Workbench',
      'VSCode',
    ],
  },
];
