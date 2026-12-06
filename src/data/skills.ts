export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Software Development',
    items: ['C#', 'Java', 'VB.NET', '.NET', 'ASP.NET MVC', 'Python', 'JavaScript', 'TypeScript', 'Vue.js', 'React (basic)', 'HTML', 'CSS', 'Shopify Liquid', 'WordPress', 'REST APIs', 'Backend services'],
  },
  {
    title: 'AI & Agentic Systems',
    items: [
      'Claude Sonnet',
      'Claude API',
      'ChatGPT',
      'Qwen3.5',
      'Ollama',
      'AWS Bedrock',
      'LLM integrations',
      'AI agents',
      'MCP concepts',
      'Tool calling',
      'Prompt-driven workflows',
      'Prompt engineering',
      'AI-assisted engineering',
      'Structured-output evaluation',
    ],
  },
  {
    title: 'Browser & Test Automation',
    items: ['Playwright', 'Cypress', 'Selenium', 'Stagehand', 'NUnit', 'JUnit', 'BDD', 'Gherkin', 'UI automation', 'API automation', 'Regression testing', 'End-to-end testing'],
  },
  {
    title: 'API & Data',
    items: ['Postman', 'Swagger/OpenAPI', 'JSON', 'SQL', 'SQL Server', 'PostgreSQL', 'MySQL', 'Database validation', 'Backend and business-rule validation'],
  },
  {
    title: 'DevOps & Delivery',
    items: ['Azure DevOps', 'Azure Pipelines', 'GitHub Actions', 'Jenkins', 'Git', 'CI troubleshooting', 'Docker', 'Agile/Scrum'],
  },
  {
    title: 'Azure Services',
    items: ['Azure DevOps Repos', 'Azure Boards', 'Azure Test Plans', 'Azure Artifacts', 'Azure Key Vault', 'Microsoft Entra ID (Azure AD)', 'Azure Monitor', 'Application Insights', 'Log Analytics'],
  },
  {
    title: 'AWS Services',
    items: ['Amazon S3', 'AWS Lambda', 'Amazon EC2', 'Amazon ECS', 'AWS IAM', 'AWS Secrets Manager', 'Amazon CloudWatch', 'Amazon RDS', 'Amazon DynamoDB', 'Amazon SQS'],
  },
  {
    title: 'Tools & Environments',
    items: ['Cursor', 'Claude Code', 'VS Code', 'Visual Studio', 'SQL Server Management Studio', 'SQL Workbench', 'Postman', 'Git'],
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
];
