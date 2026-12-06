export type Stage = 'ongoing' | 'planned' | 'none';

export const research = {
  title: 'A Trajectory-Level Reliability Testing for Multi-Step Tool-Calling LLM Agents',
  overview:
    'Exploring how to evaluate the reliability of LLM agents beyond individual tool calls, focusing on complete multi-step execution trajectories.',
  disclaimer:
    'Ongoing work. No results, publications, citations, or institutional affiliations are claimed on this page.',
  stages: [
    { label: 'Scope & questions', stage: 'ongoing' as Stage, note: 'Defining the problem and evaluation framing.' },
    { label: 'Experiments', stage: 'planned' as Stage, note: 'Not yet reported.' },
    { label: 'Results', stage: 'none' as Stage, note: 'No completed results.' },
  ],
  objectives: [
    'Define reliability for an agent across an entire tool-calling trajectory, not a single call.',
    'Identify where and how failures emerge as steps accumulate.',
    'Evaluate whether recovery mechanisms change the outcome of a trajectory.',
  ],
  questions: [
    'How do failures compound across steps compared with single-call accuracy?',
    'Which failure types dominate: tool selection, argument construction, execution, or recovery?',
    'What do trajectory-level metrics reveal that per-call metrics hide?',
    'How well do agents recover after an intermediate failure?',
  ],
  approach: [
    'Run agents on multi-step tasks drawn from established tool-use benchmarks.',
    'Record full trajectories: selected tools, arguments, tool responses, and recoveries.',
    'Score at the trajectory level alongside per-call correctness.',
    'Classify failures and compare their distribution across steps.',
  ],
  datasets: [
    {
      name: 'API-Bank',
      note: 'Benchmark for evaluating tool-augmented LLMs on API-call planning and execution.',
      href: 'https://github.com/AlibabaResearch/DAMO-ConvAI/tree/main/api-bank',
    },
    {
      name: 'StableToolBench',
      note: 'Stabilised variant of ToolBench for more reproducible multi-step tool-use evaluation.',
      href: 'https://github.com/THUNLP-MT/StableToolBench',
    },
  ],
  failureClasses: [
    'Tool selection',
    'Argument construction',
    'Execution failure',
    'Failed recovery',
    'Incomplete trajectory',
  ],
  failureNote: 'Working taxonomy. Expected to change as experiments begin.',
  future: [
    'Reliability metrics that generalise across benchmarks.',
    'Comparing recovery strategies under controlled failure injection.',
    'Connecting trajectory-level findings to practical agent design.',
  ],
};
