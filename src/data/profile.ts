/**
 * Central profile + link config. Empty string = not supplied yet.
 * Empty links render as muted, non-clickable placeholders (see ContactLink).
 */
export interface NavItem {
  label: string;
  id: string;
  /** Extra section ids that keep this item highlighted while in view. */
  includes?: string[];
}

export const profile = {
  name: 'Mustansar Iqbal',
  initials: 'MI',
  label: 'AI Software Engineer / Automation Engineer',
  headline: 'I build intelligent systems that make software work smarter.',
  intro:
    'From AI-powered browser automation to dependable software systems, I build solutions that combine intelligent workflows with solid engineering.',
  availability: 'Open to interesting engineering opportunities.',
  links: {
    github: 'https://github.com/mustansar-iqbal',
    linkedin: 'https://www.linkedin.com/in/mustansar-iqbal-hamza/',
    email: 'mustansariqbal45@gmail.com',
    resume: '', // TODO: add resume URL, e.g. '/resume.pdf' after placing the file in /public
  },
} as const;

export const nav: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise', includes: ['skills'] },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Research', id: 'research', includes: ['philosophy'] },
  { label: 'Contact', id: 'contact' },
];

export const about = {
  heading: 'Engineering across software, automation, and intelligence.',
  paragraphs: [
    "I'm a software engineer with experience spanning application development, quality engineering, test automation, and AI-powered systems.",
    'I enjoy solving complex engineering problems — from building application features and integrating APIs to designing reliable automation workflows and exploring the capabilities of intelligent agents.',
    'My approach combines practical software engineering, systematic problem-solving, and continuous experimentation.',
  ],
  pullQuote:
    "Good engineering is not just about making something work. It's about building systems that remain dependable as complexity grows.",
};

export const philosophy = [
  { title: 'Reliability over shortcuts.', body: 'Systems earn trust by behaving predictably when conditions are not ideal.' },
  { title: 'Automation with intelligence.', body: 'Deterministic first. Intelligence where ambiguity genuinely needs it.' },
  { title: 'Engineering for real-world complexity.', body: 'Real software drifts, times out, and surprises. Design for that from day one.' },
];

export const contact = {
  heading: 'Have an interesting engineering challenge?',
  body: "I'm always interested in ambitious products, difficult engineering problems, AI automation, and meaningful collaborations.",
};
