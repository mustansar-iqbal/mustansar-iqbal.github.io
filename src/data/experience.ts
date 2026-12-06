/** PERMANENT RULE: no dates, years, durations or date ranges anywhere on the site. */
export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  /** One-line context, shown for the featured entry only. */
  summary?: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
  featured?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Automation Engineer',
    company: 'ReFocus AI Inc.',
    location: 'Remote',
    current: true,
    featured: true,
    summary:
      'Intelligent automation for insurance workflows: deterministic browser execution, with LLM-assisted recovery and validation where it adds real value.',
    responsibilities: [
      'Designed deterministic-first insurance automation workflows using Stagehand and Claude Sonnet through AWS Bedrock.',
      'Built LLM fallback and recovery mechanisms for situations where conventional browser automation encounters failed, dynamic, or unexpected interactions.',
      'Implemented recovery for failed and timed-out wizard steps, including failure DOM capture, structured JSON output repair, and typed error handling.',
      'Developed validation-and-repair workflows to recover incorrect or incomplete automation results while preserving deterministic business logic and critical quote data.',
      'Improved AI fallback reliability through prompt sanitization, OTP and PII redaction, structured logging safeguards, and automated unit tests.',
      'Implemented evidence-based debugging through failure DOM snapshots and step screenshots, including S3-based evidence capture.',
      'Favored deterministic automation for business-critical fields to reduce inconsistent data entry and inaccurate insurance quotes.',
      'Created Cursor Agent Skills and workspace rules for carrier onboarding and review.',
      'Collaborated across Cursor and Claude Code workflows using isolated work lanes.',
    ],
    technologies: ['TypeScript', 'Node.js', 'Playwright', 'Stagehand', 'Claude Sonnet', 'AWS Bedrock', 'AWS S3', 'Docker', 'Jest', 'AWS Lambda', 'Amazon EC2', 'Amazon ECS', 'AWS IAM', 'AWS Secrets Manager', 'Amazon CloudWatch', 'Amazon RDS', 'Amazon DynamoDB', 'Amazon SQS', 'Cursor', 'Claude Code'],
  },
  {
    role: 'Senior QA Automation Engineer',
    company: 'Xtel',
    location: 'Remote',
    responsibilities: [
      'Maintain and extend Playwright automation using TypeScript and BDD practices.',
      'Work with Gherkin feature files and reusable step definitions.',
      'Translate product requirements into functional, API, end-to-end, and regression coverage.',
      'Review user stories and acceptance criteria to identify missing scenarios and testability gaps.',
      'Investigate CI failures across application, test-data, configuration, and environment layers.',
      'Distinguish application defects from flaky tests and infrastructure problems.',
      'Maintain Azure DevOps pipeline configurations, schedules, environment variables, and automation failure notifications.',
      'Execute performance test scenarios, compare results against baselines, and investigate backend behavior and metric variations.',
      'Refactor legacy tests and improve reusable automation patterns.',
    ],
    technologies: ['Playwright', 'TypeScript', 'BDD', 'Gherkin', 'Azure DevOps', 'Azure Pipelines', 'Azure Test Plans', 'Azure Monitor', 'Application Insights', 'Log Analytics', 'Performance testing', 'VS Code'],
  },
  {
    role: 'AI-First QA Engineer',
    company: 'Trilogy (Khoros SaaS Platform)',
    location: 'Remote',
    responsibilities: [
      'Stabilized regression automation by distinguishing application defects from automation and environment-related failures.',
      'Extended and maintained Cypress and Selenium automation integrated with Jenkins.',
      'Used AI-assisted tooling to map code changes to existing test coverage and identify potentially impacted tests.',
      'Improved CI execution by reorganizing test order and removing redundant coverage.',
      'Performed accessibility validation using NVDA, JAWS, and VoiceOver.',
      'Validated keyboard navigation and focus management.',
    ],
    technologies: ['Java', 'JUnit', 'Cypress', 'Selenium', 'Jenkins', 'Cursor', 'AI-assisted testing', 'Accessibility testing', 'NVDA', 'JAWS', 'VoiceOver'],
  },
  {
    role: 'Software Engineer — Backend Development & QA Automation',
    company: 'Contour Software / Jonas Event Technology',
    location: 'Islamabad, Pakistan',
    responsibilities: [
      'Developed and maintained production backend services using .NET, C#, and VB.NET.',
      'Implemented business logic, validation, REST APIs, service integrations, and database operations.',
      'Delivered features end-to-end, contributing to technical design, implementation, debugging, testing, release readiness, and production support.',
      'Created Postman collections to validate API behavior, business rules, integrations, and data consistency.',
      'Wrote NUnit tests and UI/API automation.',
      'Investigated asynchronous behavior, race conditions, edge cases, and production defects.',
      'Used Azure services including Azure DevOps, Key Vault, Microsoft Entra ID, Application Insights, and Log Analytics to support application development, security, and monitoring.',
      'Participated in code reviews, Agile planning, and technical discussions.',
    ],
    technologies: ['C#', 'VB.NET', '.NET', 'REST APIs', 'Postman', 'NUnit', 'SQL', 'Azure DevOps', 'Azure Key Vault', 'Microsoft Entra ID', 'Application Insights', 'Log Analytics', 'Selenium', 'Playwright', 'Visual Studio', 'SQL Server Management Studio', 'SQL Workbench'],
  },
  {
    role: 'Freelance Software & Automation Engineer',
    company: 'Fiverr / Upwork',
    location: 'Remote',
    responsibilities: [
      'Delivered software development and QA automation solutions for client projects.',
      'Worked on backend features, workflow automation, UI/API checks, and application troubleshooting.',
      'Developed automation scripts around client workflows.',
      'Investigated application defects and verified fixes before handover.',
    ],
    technologies: ['.NET', 'Python', 'Selenium', 'HTML', 'CSS', 'Shopify Liquid', 'WordPress'],
  },
];
