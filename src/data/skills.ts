export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { title: 'AI & LLM', items: ['LLMs', 'AI Agents', 'Stagehand', 'Claude Sonnet', 'AWS Bedrock', 'Agentic Workflows'] },
  {
    title: 'Development',
    items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'VB.NET', '.NET Core', 'React', 'Vue.js', 'Angular'],
  },
  { title: 'Automation & Quality', items: ['Cypress', 'Playwright', 'Postman', 'API Testing', 'Regression Testing'] },
  { title: 'Infrastructure & Data', items: ['GitHub Actions', 'Git', 'Docker', 'AWS', 'PostgreSQL', 'SQL'] },
];
