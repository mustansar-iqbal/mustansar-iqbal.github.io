export const research = {
  title: 'A Trajectory-Level Reliability Testing for Multi-Step Tool-Calling LLM Agents',
  overview:
    'Research focused on evaluating the reliability of multi-step LLM agents, particularly how agents select tools, execute actions, handle intermediate failures, and complete end-to-end trajectories.',
  status: { label: 'Ongoing research', note: 'Work in progress. Results will be added as experiments complete.' },
  dimensions: [
    'Tool selection correctness',
    'Tool execution correctness',
    'Intermediate-step reliability',
    'Failure detection and recovery',
    'End-to-end trajectory outcomes',
    'Reproducibility and evaluation methodology',
  ],
  resources: [
    {
      name: 'API-Bank',
      note: 'Benchmark for evaluating tool-augmented LLMs on API-call planning and execution.',
      href: 'https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/api-bank',
    },
    {
      name: 'StableToolBench',
      note: 'Stabilized variant of ToolBench for more reproducible multi-step tool-use evaluation.',
      href: 'https://github.com/THUNLP-MT/StableToolBench',
    },
    {
      name: 'Ollama',
      note: 'Runtime for hosting LLMs locally, being explored for the experimental setup.',
      href: 'https://ollama.com',
    },
    {
      name: 'Tool-calling evaluation workflows',
      note: 'Evaluation workflows for scoring tool-calling behavior across whole trajectories, under exploration.',
    },
  ] as { name: string; note: string; href?: string }[],
};
