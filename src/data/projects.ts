import type { ProjectItem } from '@/types/portfolio';

export const projects: ProjectItem[] = [
  {
    id: 'car-hms',
    title: 'Cairn Hiking Event Management System',
    category: 'Full-Stack',
    summary:
      'A containerized full-stack event management platform built to handle hike sign-ups, capacity limits, waitlists, and member profiles on a modular backend and relational database. Engineered with 20+ REST API endpoints, role-based JWT authentication with token revocation, and automated background jobs backed by a retry queue to ensure secure access and reliable event notifications.',
    techStack: ['Kotlin', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/abdulrasool05/hiking-event-management-system',
    featured: true,
    accent: 'sage',
    visualType: 'hiking',
  },
  {
    id: 'e-hotels',
    title: 'e-Hotels',
    category: 'Database',
    summary:
      'A full-stack hotel booking and property management application supporting detailed room searches, online reservations, front-desk check-ins, and walk-in rentals across multiple hotel chains. Backed by an in-depth relational database design with custom SQL views, indexes, triggers, and analytical queries to enforce booking rules, speed up availability searches, and enable reporting dashboards.',
    techStack: ['Java', 'JSP', 'PostgreSQL', 'SQL', 'Bootstrap'],
    repoUrl: 'https://github.com/abdulrasool05/e-hotels',
    featured: true,
    accent: 'sand',
    visualType: 'hotel',
  },
  {
    id: 'fpl-predictor',
    title: 'FPL Squad Optimizer',
    category: 'ML / Data',
    summary:
      'Python machine learning pipeline using XGBoost and Scikit-learn to forecast Fantasy Premier League player points and optimize weekly squad selection from 150,000+ historical match records.',
    techStack: ['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy'],
    repoUrl: 'https://github.com/abdulrasool05/FPL_Points_Predictor',
    accent: 'terracotta',
    visualType: 'fpl',
  },
  {
    id: 'timely-transit',
    title: 'TimelyTransit',
    category: 'Full-Stack',
    summary:
      "A real-time Ottawa public transit web app that lets commuters look up live bus arrival times by stop and route using OC Transpo's transit data. Built to offer a more intuitive and efficient search experience.",
    techStack: ['React', 'Node.js', 'JavaScript', 'REST API'],
    repoUrl: 'https://github.com/abdulrasool05/TimelyTransitClient',
    secondaryRepoUrl: 'https://github.com/abdulrasool05/TimelyTransitBackend',
    secondaryRepoLabel: 'Backend Repo',
    accent: 'slate',
    visualType: 'transit',
  },
];
