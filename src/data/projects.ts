export type StatusKind = 'ongoing' | 'internal' | 'practice';

export interface ProjectStep {
  title: string;
  body: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  category: string;
  summary: string;
  context?: string;
  problem: string;
  approach: ProjectStep[];
  contribution: string;
  stack: string[];
  status: { kind: StatusKind; label: string; note: string };
  principle?: string;
  notice?: string;
  /** Only add links that really exist. Empty array = no links rendered. */
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: 'insurance-automation',
    index: '01',
    name: 'Intelligent Insurance Portal Automation',
    category: 'AI Engineering / Browser Automation',
    summary: 'Deterministic-first insurance portal automation with intelligent LLM-assisted recovery.',
    context: 'ReFocus AI Inc.',
    problem:
      'Web portals are built for people. Pages change, sessions time out, and responses are inconsistent. Purely scripted automation is brittle, while purely LLM-driven automation is unpredictable. The challenge is combining both without losing control.',
    approach: [
      { title: 'Deterministic execution', body: 'Predictable browser actions run as plain, testable automation.' },
      { title: 'LLM-assisted interpretation and recovery', body: 'Intelligence is invoked only when ambiguity or a failure needs interpretation, including timeout recovery.' },
      { title: 'Validation and repair', body: 'Problematic model outputs, such as malformed JSON, are validated and repaired rather than trusted.' },
      { title: 'Evidence capture', body: 'DOM and screenshot evidence supports debugging and traceability.' },
      { title: 'Sensitive-data-aware handling', body: 'Prompt sanitisation plus OTP and sensitive-data redaction before anything reaches a model.' },
    ],
    contribution:
      'Automation engineering on this system at ReFocus AI Inc.: browser workflows, LLM fallback and recovery, output validation and repair, and evidence capture.',
    stack: ['Stagehand', 'Claude Sonnet', 'AWS Bedrock', 'Browser automation'],
    status: {
      kind: 'internal',
      label: 'Internal work',
      note: 'No public repository. No metrics published.',
    },
    principle:
      'Use deterministic automation wherever possible. Introduce AI when ambiguity or recovery requires intelligent interpretation.',
    notice:
      'Architecture is described conceptually. Customer details, code, credentials, and internal implementation are intentionally not published.',
    links: [],
  },
  {
    id: 'llm-agent-reliability',
    index: '02',
    name: 'LLM Agent Reliability Research',
    category: 'AI Research / LLM Evaluation',
    summary: 'Investigating how reliability failures emerge across multi-step tool-calling trajectories in LLM-powered agents.',
    context: 'A Trajectory-Level Reliability Testing for Multi-Step Tool-Calling LLM Agents',
    problem:
      'Agents are usually evaluated one tool call at a time. Real tasks chain many calls, and a small early error can derail an entire run. Per-call scores do not show that.',
    approach: [
      { title: 'Benchmarks', body: 'API-Bank and StableToolBench as evaluation resources.' },
      { title: 'Trajectory-level evaluation', body: 'Assess complete multi-step executions instead of isolated calls.' },
      { title: 'Failure analysis', body: 'Classify tool selection and execution failures and study recovery mechanisms.' },
      { title: 'Reliability metrics', body: 'Empirical evaluation grounded in measurable reliability signals.' },
    ],
    contribution: 'Independent research: question design, evaluation approach, and experimentation.',
    stack: ['API-Bank', 'StableToolBench', 'Tool-calling LLM agents', 'Python'],
    status: {
      kind: 'ongoing',
      label: 'Ongoing research',
      note: 'No results published. Not completed.',
    },
    links: [],
  },
  {
    id: 'test-automation',
    index: '03',
    name: 'Automated Testing Frameworks',
    category: 'Quality Engineering / Test Automation',
    summary: 'Developing and maintaining UI and API automation workflows to improve regression coverage and software reliability.',
    problem:
      'Without automated checks, regressions reach users and releases slow down. Tests only help if they are planned, maintainable, and run on every change.',
    approach: [
      { title: 'UI automation', body: 'End-to-end flows with Cypress and Playwright.' },
      { title: 'API validation', body: 'Postman collections and Swagger/OpenAPI-driven checks.' },
      { title: 'Regression testing and test planning', body: 'Coverage decided deliberately around risk.' },
      { title: 'CI/CD integration', body: 'Suites run in GitHub Actions pipelines.' },
      { title: 'Failure investigation', body: 'Separating product defects from flaky tests, with PostgreSQL used for data verification.' },
    ],
    contribution: 'Developing and maintaining automation workflows across UI and API layers.',
    stack: ['Cypress', 'Playwright', 'Postman', 'Swagger/OpenAPI', 'GitHub Actions', 'PostgreSQL'],
    status: { kind: 'practice', label: 'Ongoing practice', note: 'Core engineering discipline, applied across projects.' },
    links: [],
  },
  {
    id: 'application-development',
    index: '04',
    name: 'Software Application Development',
    category: 'Software Engineering',
    summary: 'Building application features and backend systems across web development and .NET ecosystems.',
    problem: 'Business applications need features that work, structure that survives change, and data layers that stay trustworthy.',
    approach: [
      { title: 'Backend systems', body: 'C#, VB.NET, .NET Core, and ASP.NET MVC applications.' },
      { title: 'Frontend', body: 'Vue.js, Angular, and JavaScript interfaces.' },
      { title: 'Data', body: 'SQL-backed, database-driven features.' },
    ],
    contribution: 'Feature development, API integration, debugging, and optimisation across web and .NET stacks.',
    stack: ['C#', 'VB.NET', '.NET Core', 'ASP.NET MVC', 'Vue.js', 'Angular', 'JavaScript', 'SQL'],
    status: { kind: 'practice', label: 'Professional experience', note: 'No named applications published.' },
    links: [],
  },
];
