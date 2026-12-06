export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  status?: string;
}

export const education: EducationEntry[] = [
  {
    degree: 'MS Software Engineering',
    institution: 'FAST — National University of Computer and Emerging Sciences (FAST-NUCES)',
    location: 'Islamabad',
    status: 'In progress',
  },
  {
    degree: 'BS Computer Science',
    institution: 'PMAS-Arid Agriculture University (UAAR)',
    location: 'Rawalpindi',
  },
];
