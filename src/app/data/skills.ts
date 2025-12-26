import { signal } from '@angular/core';

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
  color?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  description: string;
  skills: Skill[];
}

export const skillsData = signal<SkillCategory[]>([
  {
    category: 'Frontend Development',
    icon: '🎨',
    description: 'Building responsive and performant user interfaces',
    skills: [
      { name: 'Angular', level: 90, color: '#dd0031' },
      { name: 'TypeScript', level: 85, color: '#007acc' },
      { name: 'JavaScript', level: 85, color: '#f7df1e' },
      { name: 'HTML5', level: 90, color: '#e34f26' },
      { name: 'CSS3', level: 85, color: '#264de4' },
      { name: 'AngularJS', level: 80, color: '#a6120d' },
      { name: 'Responsive Design', level: 85 }
    ]
  },
  {
    category: 'Backend Development',
    icon: '⚙️',
    description: 'Server-side applications and API development',
    skills: [
      { name: 'NodeJS', level: 80, color: '#339933' },
      { name: 'ExpressJS', level: 75, color: '#000000' },
      { name: 'MongoDB', level: 75, color: '#47a248' },
      { name: 'MySQL', level: 70, color: '#4479a1' }
    ]
  },
  {
    category: 'Development Tools',
    icon: '🛠️',
    description: 'Build tools and development workflows',
    skills: [
      { name: 'Webpack', level: 75 },
      { name: 'Git', level: 85, color: '#f05032' },
      { name: 'NPM', level: 85, color: '#cb3837' },
      { name: 'Gulp', level: 70 }
    ]
  },
  {
    category: 'Architecture & Patterns',
    icon: '📐',
    description: 'Software design patterns and architecture',
    skills: [
      { name: 'MVC', level: 85 },
      { name: 'MVVM', level: 80 },
      { name: 'Component Architecture', level: 85 },
      { name: 'REST APIs', level: 80 }
    ]
  },
  {
    category: 'Soft Skills',
    icon: '🤝',
    description: 'Professional and interpersonal abilities',
    skills: [
      { name: 'Team Collaboration', level: 90 },
      { name: 'Problem Solving', level: 85 },
      { name: 'Client Communication', level: 85 },
      { name: 'Project Management', level: 80 }
    ]
  }
]);