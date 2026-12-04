export interface Project {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  url: string;
  demoUrl?: string;
  badge?: string;
}

// =========================================================================
// TODO: 替换为你的代表性开源项目、数据集、Benchmark 或演示工具
// =========================================================================
export const projects: Project[] = [
  {
    name: 'HearInContext',
    tagline: 'Implicit Context Benchmark for Speech Recognition',
    description:
      'Open evaluation suite, prompts, and audio-context test cases designed to stress-test speech foundation models.',
    tags: ['Benchmark', 'ASR', 'Speech LLM', 'Python'],
    year: '2026',
    url: 'https://github.com/candle1220',
    badge: 'Open Source',
  },
  {
    name: 'Acoustic-Text Fusion Toolkit',
    tagline: 'Reproducible Multimodal Speech Modeling Pipeline',
    description:
      'Clean PyTorch training & evaluation scripts for combining self-supervised speech encoders with pretrained language models.',
    tags: ['PyTorch', 'Multimodal', 'Audio SSL'],
    year: '2025',
    url: 'https://github.com/candle1220',
    badge: 'PyTorch',
  },
];
