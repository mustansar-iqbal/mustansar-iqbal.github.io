/** PERMANENT RULE: no dates, years, durations or date ranges anywhere on the site. */
export interface ExperienceEntry {
  company: string;
  role: string;
  summary: string;
  highlights: string[];
  current?: boolean;
  /** True = unverified placeholder; rendered with a dashed "to be added" treatment. */
  placeholder?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    company: 'ReFocus AI Inc.',
    role: 'Automation Engineer',
    current: true,
    summary:
      'Working on intelligent automation systems that combine deterministic browser workflows with LLM-assisted recovery and validation.',
    highlights: [
      'AI-powered browser automation',
      'Deterministic-first execution',
      'LLM fallback and recovery',
      'Automation reliability',
      'Workflow debugging',
      'Evidence capture',
    ],
  },
  {
    company: 'Previous employer',
    role: 'Role title',
    placeholder: true,
    summary: 'Placeholder. Add verified earlier employment in src/data/experience.ts.',
    highlights: [],
  },
];
