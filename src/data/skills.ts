export interface SkillGroup {
  title: string;
  items: string[];
}

export interface SkillTier {
  title: string;
  note: string;
  groups: SkillGroup[];
}

/**
 * Tiers reflect depth of experience. Only list a technology where the level of use supports it.
 * Core = used across professional roles. Practical = working knowledge from projects and
 * freelance work. Exploration = learning and research, not production experience.
 */
export const skillTiers: SkillTier[] = [
  {
    title: 'Core professional technologies',
    note: 'Technologies from my professional work. Each role used a different subset.',
    groups: [
      {
        title: 'Software Development',
        items: ['C#', 'VB.NET', '.NET', 'ASP.NET MVC', 'Python', 'JavaScript', 'TypeScript', 'Vue.js', 'REST APIs', 'Backend services'],
      },
      {
        title: 'AI Automation & Agentic Systems',
        items: [
          'Claude Sonnet',
          'AWS Bedrock',
          'Stagehand',
          'LLM integrations',
          'AI agents',
          'Tool calling',
          'Prompt-driven workflows',
          'Prompt engineering',
          'AI-assisted engineering',
          'Structured-output evaluation',
        ],
      },
      {
        title: 'Browser & Test Automation',
        items: ['Playwright', 'Cypress', 'Selenium', 'NUnit', 'BDD', 'Gherkin', 'UI automation', 'API automation', 'Regression testing', 'End-to-end testing'],
      },
      {
        title: 'API & Data',
        items: ['Postman', 'Swagger/OpenAPI', 'JSON', 'SQL', 'SQL Server', 'PostgreSQL', 'MySQL', 'Database validation', 'Backend and business-rule validation'],
      },
      {
        title: 'DevOps & Delivery',
        items: ['Azure DevOps', 'Azure Pipelines', 'GitHub Actions', 'Jenkins', 'Git', 'Docker', 'AWS S3', 'CI troubleshooting', 'Agile/Scrum'],
      },
      {
        title: 'Quality Engineering',
        items: [
          'Functional testing',
          'Integration testing',
          'Smoke testing',
          'Regression testing',
          'UAT',
          'Exploratory testing',
          'Test planning',
          'Test case design',
          'Risk-based coverage',
          'Defect reporting',
          'Root-cause analysis',
          'Performance test execution',
          'Accessibility testing',
          'Release validation',
        ],
      },
      { title: 'Developer Tools', items: ['Cursor', 'Claude Code'] },
    ],
  },
  {
    title: 'Practical working knowledge',
    note: 'Used where a project or task called for it.',
    groups: [
      { title: 'Web & CMS', items: ['React (basic)', 'HTML', 'CSS', 'Shopify Liquid', 'WordPress'] },
      { title: 'Java testing', items: ['Java', 'JUnit'] },
      {
        title: 'Cloud services',
        items: ['Azure Key Vault', 'Microsoft Entra ID', 'Application Insights', 'AWS Lambda', 'Amazon EC2', 'Amazon ECS', 'AWS Secrets Manager'],
      },
      { title: 'IDEs & database tools', items: ['VS Code', 'Visual Studio', 'SQL Server Management Studio'] },
    ],
  },
  {
    title: 'Research & exploration',
    note: 'Hands-on learning and research, not production experience.',
    groups: [
      { title: 'LLMs & agents', items: ['MCP concepts', 'Ollama', 'Qwen3.5', 'Locally hosted LLMs'] },
      { title: 'Agent evaluation', items: ['Tool-calling evaluation workflows', 'API-Bank', 'StableToolBench'] },
    ],
  },
];
