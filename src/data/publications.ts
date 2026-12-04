export type VenueTone = 'blue' | 'green' | 'amber';

export interface Publication {
  id: string;
  title: string;
  /** 作者列表，与 profile.name 一致的名字会自动加粗下划线 */
  authors: string[];
  /** 会议或期刊全称 */
  venue: string;
  /** 徽章短名 */
  venueShort: string;
  venueTone?: VenueTone;
  year: number;
  /** 可选亮点标签，如 'Oral' | 'Spotlight' | 'Benchmark' */
  highlight?: string;
  /** 分类标签（用于页面顶部筛选按钮） */
  categories: string[];
  /** 是否在默认精选视图展示 */
  selected: boolean;
  /** 一句话核心贡献（Jon Barron 风格） */
  summary: string;
  /** 展开后的完整摘要 */
  abstract: string;
  /** 论文缩略图（放在 public/teasers/ 下） */
  teaser: string;
  /** 鼠标悬停切换的对比图/架构细节图（可选） */
  teaserHover?: string;
  links: {
    paper?: string;
    arxiv?: string;
    code?: string;
    project?: string;
    slides?: string;
    poster?: string;
    dataset?: string;
  };
  bibtex: string;
}

// =========================================================================
// TODO: 每发一篇新论文，只需要在这里新增一个对象，再 git push 即可自动更新
// =========================================================================
export const publications: Publication[] = [
  {
    id: 'hearincontext-2026',
    title: 'HearInContext: Evaluating Implicit Contextual Reasoning in Speech Recognition',
    authors: ['Your Name', 'Co-Author A', 'Co-Author B'],
    venue: 'Preprint / Open Benchmark',
    venueShort: "Benchmark '26",
    venueTone: 'blue',
    year: 2026,
    highlight: 'Spotlight',
    categories: ['Benchmark', 'Speech'],
    selected: true,
    summary:
      'A systematic benchmark diagnosing how modern ASR and speech-LLM systems leverage implicit conversational and domain context.',
    abstract:
      'Automatic speech recognition models achieve strong surface accuracy yet frequently struggle when disambiguation relies on implicit prior context. We introduce a curated benchmark and fine-grained evaluation protocol probing contextual grounding across diverse acoustic and linguistic scenarios.',
    teaser: '/teasers/paper1.svg',
    teaserHover: '/teasers/paper1-hover.svg',
    links: {
      arxiv: 'https://arxiv.org/',
      code: 'https://github.com/candle1220',
      project: '#',
    },
    bibtex: `@article{yourname2026hearincontext,
  title={HearInContext: Evaluating Implicit Contextual Reasoning in Speech Recognition},
  author={Your Name and Co-Author A and Co-Author B},
  journal={arXiv preprint},
  year={2026}
}`,
  },
  {
    id: 'interspeech-2025',
    title: 'Multimodal Acoustic-Linguistic Fusion for Cognitive and Speech Analysis',
    authors: ['Your Name', 'Co-Author C', 'Advisor Name'],
    venue: 'Proc. Interspeech 2025',
    venueShort: "Interspeech '25",
    venueTone: 'green',
    year: 2025,
    highlight: 'Conference',
    categories: ['Speech', 'Multimodal'],
    selected: true,
    summary:
      'Jointly models self-supervised acoustic cues and linguistic semantics for robust cross-modal speech assessment.',
    abstract:
      'We propose a lightweight cross-modal fusion architecture that aligns frame-level acoustic representations with contextual text embeddings, achieving consistent gains across standard speech evaluation splits while remaining compute-efficient.',
    teaser: '/teasers/paper2.svg',
    teaserHover: '/teasers/paper2-hover.svg',
    links: {
      paper: '#',
      slides: '#',
      code: 'https://github.com/candle1220',
    },
    bibtex: `@inproceedings{yourname2025multimodal,
  title={Multimodal Acoustic-Linguistic Fusion for Cognitive and Speech Analysis},
  author={Your Name and Co-Author C and Advisor Name},
  booktitle={Proc. Interspeech},
  year={2025}
}`,
  },
  {
    id: 'icassp-2025',
    title: 'Emotional Distress Detection in Speech via Self-Supervised Representations',
    authors: ['Your Name', 'Co-Author D'],
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    venueShort: "ICASSP '25",
    venueTone: 'amber',
    year: 2025,
    categories: ['Speech'],
    selected: true,
    summary:
      'Explores prosodic and self-supervised speech features to detect subtle emotional distress under noisy real-world conditions.',
    abstract:
      'Detecting emotional distress from spontaneous speech requires capturing both fine-grained prosodic shifts and long-range temporal cues. We systematically evaluate self-supervised speech backbones and introduce a calibrated multi-layer aggregation scheme.',
    teaser: '/teasers/paper3.svg',
    teaserHover: '/teasers/paper3-hover.svg',
    links: {
      paper: '#',
      poster: '#',
    },
    bibtex: `@inproceedings{yourname2025distress,
  title={Emotional Distress Detection in Speech via Self-Supervised Representations},
  author={Your Name and Co-Author D},
  booktitle={IEEE ICASSP},
  year={2025}
}`,
  },
];
