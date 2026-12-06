export interface ExpertiseArea {
  id: string;
  title: string;
  blurb: string;
  items: string[];
}

export const expertise: ExpertiseArea[] = [
  {
    id: 'ai',
    title: 'AI & Agentic Systems',
    blurb: 'Deterministic-first automation, with LLMs applied to recovery and interpretation where they add real value.',
    items: [
      'LLM fallback and recovery',
      'Agentic workflows and tool calling',
      'Validation and repair of model output',
      'Prompt sanitization and PII redaction',
      'Evidence-based debugging',
      'AI-assisted engineering workflows',
    ],
  },
  {
    id: 'software',
    title: 'Backend & Software Engineering',
    blurb: 'Production backend and application development, from design through release and support.',
    items: [
      'Backend and full-stack development',
      '.NET, C#, and VB.NET',
      'REST APIs and service integrations',
      'Database-driven applications',
      'Production debugging',
      'Code review and Agile delivery',
    ],
  },
  {
    id: 'quality',
    title: 'Quality Engineering',
    blurb: 'Test automation and validation across UI, API, data, and performance.',
    items: [
      'Playwright, Cypress, and Selenium',
      'BDD with Gherkin',
      'API and backend validation',
      'CI failure investigation',
      'Performance test execution',
      'Accessibility testing',
    ],
  },
  {
    id: 'research',
    title: 'Agent Reliability Research',
    blurb: 'Ongoing research into how multi-step LLM agents select tools, execute actions, and recover from failures.',
    items: [
      'Tool-calling evaluation',
      'Trajectory-level reliability',
      'Failure detection and recovery',
      'Locally hosted LLMs',
      'Reproducible methodology',
      'API-Bank and StableToolBench',
    ],
  },
];
