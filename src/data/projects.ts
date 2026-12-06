export type StatusKind = 'professional' | 'prototype' | 'capability';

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
    id: 'insurance-workflow-automation',
    index: '01',
    name: 'Insurance Carrier Workflow Automation',
    category: 'AI Automation / Browser Automation',
    summary:
      'Multi-step browser automation for insurance quote workflows, covering authentication, customer and risk data entry, quote submission, and quote-result extraction.',
    context: 'ReFocus AI Inc.',
    problem:
      'A quote workflow spans many dynamic steps across carrier portals. One wrong value produces an inaccurate quote, and one unexpected page can stall the whole run. Scripted automation is brittle, and fully LLM-driven automation is unpredictable.',
    approach: [
      { title: 'Deterministic browser automation', body: 'Playwright and Stagehand drive authentication, data entry, submission, and result extraction as predictable steps.' },
      { title: 'Checkpoints and state handling', body: 'Workflow checkpoints keep multi-step runs recoverable instead of restarting from scratch.' },
      { title: 'LLM fallback and recovery', body: 'Claude Sonnet through AWS Bedrock handles failed, dynamic, or unexpected interactions, with failure diagnosis and recovery.' },
      { title: 'Quote-data validation', body: 'Results are validated and repaired while critical quote data stays under deterministic logic.' },
      { title: 'Evidence capture', body: 'DOM snapshots and screenshots make failures traceable and debuggable.' },
    ],
    contribution:
      'Contributed to this workflow automation as Automation Engineer at ReFocus AI Inc.: browser workflows, LLM fallback and recovery, output validation and repair, and evidence capture.',
    stack: ['TypeScript', 'Node.js', 'Playwright', 'Stagehand', 'Claude Sonnet', 'AWS Bedrock'],
    status: { kind: 'professional', label: 'Professional work', note: 'Flagship project. No public repository.' },
    principle:
      'Use deterministic automation wherever possible. Introduce AI when ambiguity or recovery requires intelligent interpretation.',
    notice:
      'Described conceptually. Customer details, code, credentials, and internal implementation are intentionally not published.',
    links: [],
  },
  {
    id: 'ci-failure-triage',
    index: '02',
    name: 'AI-Assisted CI Failure Triage',
    category: 'AI Engineering / Developer Productivity',
    summary:
      'A prototype exploring AI-assisted analysis of CI artifacts to classify failures into product defects, environment issues, test-data problems, and flaky tests.',
    problem:
      'When a pipeline fails, engineers spend time working out whether the cause is the product, the environment, the test data, or the test itself. That first triage step is repetitive and a good candidate for assistance.',
    approach: [
      { title: 'CI artifacts as input', body: 'Build output and failure artifacts from Jenkins runs are the raw material for analysis.' },
      { title: 'LLM-assisted classification', body: 'Failures are classified as product defect, environment issue, test-data problem, or flaky test.' },
      { title: 'MCP concepts', body: 'Explores how tool-style access to CI context could feed the analysis.' },
    ],
    contribution: 'Hands-on exploration and prototyping of the approach.',
    stack: ['Python', 'Jenkins', 'MCP concepts', 'LLMs'],
    status: { kind: 'prototype', label: 'Prototype', note: 'Hands-on project, not a deployed product.' },
    links: [],
  },
  {
    id: 'llm-support-assistant',
    index: '03',
    name: 'LLM Chatbot / Support Assistant',
    category: 'AI / LLM Applications',
    summary:
      'An LLM-powered assistant with tool integrations and evaluation scenarios for tool selection, edge cases, and grounded responses.',
    problem:
      'A support assistant is only useful if it picks the right tool, answers from real data instead of guessing, and handles awkward inputs gracefully.',
    approach: [
      { title: 'Tool integrations', body: 'The assistant is connected to tools through MCP and tool calling.' },
      { title: 'Tool selection', body: 'Evaluation scenarios check whether the right tool is chosen for a request.' },
      { title: 'Structured, grounded responses', body: 'Responses are structured and tied to tool results.' },
      { title: 'Edge-case evaluation', body: 'Scenarios target unusual and failure-prone inputs, not just the happy path.' },
    ],
    contribution: 'Built during company hackathons as hands-on exploration of tool integrations and evaluation scenarios.',
    stack: ['Python', 'MCP', 'LLMs', 'Tool calling'],
    status: { kind: 'prototype', label: 'Hackathon project', note: 'Not a production deployment. No public repository.' },
    links: [],
  },
  {
    id: 'ui-regression-api-automation',
    index: '04',
    name: 'UI, Regression & API Automation',
    category: 'Quality Engineering',
    summary:
      'Automation and verification work across application workflows, API endpoints, backend business rules, and database outcomes.',
    problem:
      'Releases are only as safe as the checks behind them. Coverage has to span the UI, the API, the business rules behind it, and the data that ends up in the database.',
    approach: [
      { title: 'UI and regression automation', body: 'Playwright with TypeScript, plus Cypress and Selenium for regression suites.' },
      { title: 'BDD', body: 'Gherkin feature files with reusable step definitions.' },
      { title: 'API validation', body: 'Postman and Swagger/OpenAPI checks against endpoints and business rules.' },
      { title: 'Data verification', body: 'SQL-based checks confirm that database outcomes match expectations.' },
      { title: 'CI failure investigation', body: 'Azure DevOps and Jenkins failures traced to application, test, data, or environment causes.' },
    ],
    contribution: 'Built and maintained across professional roles. Presented as a consolidated engineering capability.',
    stack: ['Playwright', 'TypeScript', 'Cypress', 'Selenium', 'Postman', 'Swagger/OpenAPI', 'SQL', 'Azure DevOps', 'Jenkins'],
    status: { kind: 'capability', label: 'Engineering capability', note: 'Applied across several roles.' },
    links: [],
  },
];
