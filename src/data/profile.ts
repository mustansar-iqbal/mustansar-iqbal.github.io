/**
 * Central profile + link config.
 */
export interface NavItem {
  label: string;
  id: string;
  /** Extra section ids that keep this item highlighted while in view. */
  includes?: string[];
}

export const profile = {
  name: 'Mustansar Iqbal Hamza',
  initials: 'MI',
  label: 'Software Engineer | AI & Agentic Systems | Backend & Quality Engineering',
  location: 'Islamabad, Pakistan',
  tagline: 'Backend engineering, browser and API automation, and LLM-based workflows, validated end to end.',
  headline: 'Software Engineer building AI-powered systems, intelligent automation, and reliable software products.',
  intro:
    'I build and validate production workflows end-to-end, from backend implementation and test automation to AI-assisted recovery and release validation.',
  availability: 'Open to interesting engineering opportunities.',
  links: {
    github: 'https://github.com/mustansar-iqbal',
    linkedin: 'https://www.linkedin.com/in/mustansar-iqbal-hamza/',
    email: 'mustansariqbal45@gmail.com',
    resume: '', // Only set when a real file exists in /public (none today).
  },
} as const;

export const nav: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise', includes: ['skills'] },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience', includes: ['education'] },
  { label: 'Research', id: 'research', includes: ['philosophy'] },
  { label: 'Contact', id: 'contact' },
];

export const about = {
  heading: 'Engineering across software, automation, and intelligence.',
  lede:
    'I am a Software Engineer working across AI-powered automation, backend development, and quality engineering.',
  paragraphs: [
    'My technical background includes .NET, C#, VB.NET, Python, JavaScript, TypeScript, REST APIs, SQL, and modern browser automation frameworks.',
    'I build and validate production workflows end-to-end, combining deterministic software engineering with AI-assisted capabilities where they provide genuine value.',
    'My experience includes multi-step browser automation, API and backend validation, CI/CD integration, production debugging, test automation, and LLM-powered workflow recovery.',
    'I am particularly interested in agentic systems, tool-calling LLMs, and methods for evaluating the reliability of AI agents across multi-step execution trajectories.',
  ],
  pullQuote:
    "I believe good engineering is not just about making something work. It's about building systems that remain dependable as complexity grows.",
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
