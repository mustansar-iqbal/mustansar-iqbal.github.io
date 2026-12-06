export interface ExpertiseArea {
  id: string;
  title: string;
  blurb: string;
  items: string[];
}

export const expertise: ExpertiseArea[] = [
  {
    id: 'ai',
    title: 'AI Engineering & Intelligent Automation',
    blurb: 'LLMs used where interpretation and recovery are needed, wrapped in engineering that keeps them accountable.',
    items: [
      'LLM-powered workflows',
      'AI agent systems',
      'Tool-calling architectures',
      'Intelligent browser automation',
      'LLM fallback and recovery',
      'Automation reliability',
    ],
  },
  {
    id: 'software',
    title: 'Software Engineering',
    blurb: 'Application development across the stack, with attention to structure and maintainability.',
    items: [
      'Frontend development',
      'Backend development',
      'REST API integration',
      'Database-driven applications',
      'Software architecture',
      'Debugging and optimization',
    ],
  },
  {
    id: 'quality',
    title: 'Quality Engineering',
    blurb: 'Test automation treated as engineering: planned, maintainable, and wired into delivery.',
    items: [
      'Cypress',
      'Playwright',
      'UI automation',
      'API testing',
      'Regression testing',
      'CI/CD integration',
      'Test strategy',
    ],
  },
  {
    id: 'research',
    title: 'Research & Experimentation',
    blurb: 'Studying how LLM agents fail across whole executions, not just single calls.',
    items: [
      'LLM agent reliability',
      'Multi-step tool calling',
      'Trajectory-level evaluation',
      'Benchmarking',
      'Failure classification',
      'Experimental methodology',
    ],
  },
];
