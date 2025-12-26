import { signal } from '@angular/core';

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string[];
  technologies: string[];
  logo?: string;
}

export const experienceData = signal<Experience[]>([
  {
    company: 'EPPS Infotech Pvt. Ltd.',
    role: 'UI Developer',
    duration: 'Apr 2024-Present',
    location: 'Pune, India',
    description: [
      'Developed and maintained responsive Angular-based applications with emphasis on scalability and performance.',
      'Integrated REST APIs and handled data rendering between front-end and back-end components.',
      'Worked on NAVYOJNA, a management system for Indian Navy Dockyard operations using Angular, TypeScript, and Tailwind CSS.',
      'Implemented NPM scripts for efficient build and deployment.',
      'Followed MVC/MVVM architecture and optimized UI components for better maintainability.',
      'Collaborated with clients to gather requirements and customized templates accordingly.'
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'REST APIs',
      'NPM',
      'MVC/MVVM'
    ],
    logo: '/assets/images/companies/epps.jpg'
  }
]);