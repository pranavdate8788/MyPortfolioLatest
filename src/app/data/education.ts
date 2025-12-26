import { signal } from '@angular/core';

export interface Education {
  school: string;
  degree: string;
  field: string;
  score: string;
  duration: string;
  logo?: string;
}

export const educationData = signal<Education[]>([
  {
    school: 'Government College of Engineering, Yavatmal',
    degree: 'Bachelor of Technology',
    field: 'Computer Engineering',
    score: 'CGPA: 8.53',
    duration: '2019-2024',
    logo: '/assets/images/education/gcoey.jpg'
  },
  {
    school: 'Vidyadham Junior College of Science',
    degree: 'HSC',
    field: 'Science',
    score: '70.15%',
    duration: '2018-2019',
    logo: '/assets/images/education/vjc.jpg'
  },
  {
    school: 'Lokkseva English Medium School',
    degree: 'SSC',
    field: 'Science',
    score: '85.40%',
    duration: '2016-2017',
    logo: '/assets/images/education/lems.jpg'
  }
]);