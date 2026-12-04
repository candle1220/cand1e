export type VenueTone = 'blue' | 'green' | 'amber';

export interface Publication {
  id: string;
  title: string;
  /** 作者列表，保留真实姓名；与 profile.authorName 一致的名字自动加粗高亮 */
  authors: string[];
  /** 简洁会议/期刊名（含年份） */
  venue: string;
  venueTone?: VenueTone;
  highlight?: string;
  categories: string[];
  summary: string;
  /** 与整站风格统一的科研视觉图（位于 public/teasers/） */
  teaser: string;
  /** 点击标题和图片直接跳转的主链接（优先 arXiv，无 arXiv 则为官方论文页） */
  primaryUrl: string;
  links: {
    arxiv?: string;
    paper?: string;
    code?: string;
    dataset?: string;
  };
  bibtex: string;
}

export const publications: Publication[] = [
  {
    id: 'atadd-mm2026',
    title: 'Hidden-Domain Routing for All-Type Audio Deepfake Detection',
    authors: ['Yifan Gao', 'Yao Tian', 'Hongbin Suo', 'Haonan Lu'],
    venue: 'ACM MM 2026',
    venueTone: 'blue',
    highlight: '🏆 AT-ADD 1st Place',
    categories: ['ASR & Audio'],
    summary:
      'Treats unknown audio type as a hidden domain condition, dynamically routing speech, sound, singing, and music to specialized experts for 96.10% Macro-F1.',
    teaser: '/teasers/atadd.svg',
    primaryUrl: 'https://arxiv.org/abs/2608.00493',
    links: {
      arxiv: 'https://arxiv.org/abs/2608.00493',
      paper: 'https://doi.org/10.1145/3767308.3836630',
    },
    bibtex: `@inproceedings{gao2026hiddendomain,
  title={Hidden-Domain Routing for All-Type Audio Deepfake Detection},
  author={Gao, Yifan and Tian, Yao and Suo, Hongbin and Lu, Haonan},
  booktitle={Proceedings of the 34th ACM International Conference on Multimedia (MM '26)},
  year={2026},
  doi={10.1145/3767308.3836630}
}`,
  },
  {
    id: 'hearincontext-2026',
    title: 'HearInContext: A Benchmark for Implicit Context in Speech Recognition',
    authors: ['Yifan Gao', 'Yao Tian', 'Hongbin Suo'],
    venue: 'arXiv 2026',
    venueTone: 'blue',
    highlight: 'Benchmark',
    categories: ['ASR & Audio'],
    summary:
      'Can ASR models resolve homophones from unspoken conversational cues? A 3,764-case bilingual benchmark evaluating implicit contextual reasoning without hurting general WER.',
    teaser: '/teasers/hearincontext.svg',
    primaryUrl: 'https://arxiv.org/abs/2609.18680',
    links: {
      arxiv: 'https://arxiv.org/abs/2609.18680',
      code: 'https://github.com/OPPO-Mente-Lab/HearInContext',
      dataset: 'https://huggingface.co/datasets/OPPOer/HearInContext',
    },
    bibtex: `@article{gao2026hearincontext,
  title={HearInContext: A Benchmark for Implicit Context in Speech Recognition},
  author={Gao, Yifan and Tian, Yao and Suo, Hongbin},
  journal={arXiv preprint arXiv:2609.18680},
  year={2026}
}`,
  },
  {
    id: 'dstcnet-spl2026',
    title: "A Dual-Stage Time-Context Network for Speech-Based Alzheimer's Disease Detection",
    authors: ['Yifan Gao', 'Long Guo', 'Hong Liu'],
    venue: 'IEEE SPL 2026',
    venueTone: 'blue',
    categories: ['Speech Health'],
    summary:
      'Bridges microscopic acoustic anomalies and long-form discourse dynamics through dual-stage temporal context aggregation for early cognitive screening.',
    teaser: '/teasers/dstcnet.svg',
    primaryUrl: 'https://arxiv.org/abs/2502.13064',
    links: {
      arxiv: 'https://arxiv.org/abs/2502.13064',
      paper: 'https://doi.org/10.1109/LSP.2026.3655341',
    },
    bibtex: `@article{gao2026dualstage,
  title={A Dual-Stage Time-Context Network for Speech-Based Alzheimer's Disease Detection},
  author={Gao, Yifan and Guo, Long and Liu, Hong},
  journal={IEEE Signal Processing Letters},
  year={2026},
  doi={10.1109/LSP.2026.3655341}
}`,
  },
  {
    id: 'belle-tts-2025',
    title: 'Bayesian Speech Synthesizers Can Learn from Multiple Teachers',
    authors: ['Ziyang Zhang', 'Yifan Gao', 'Xuenan Xu', 'Baoxiang Li', 'Wen Wu', 'Chao Zhang'],
    venue: 'arXiv 2025',
    venueTone: 'blue',
    categories: ['Speech Generation'],
    summary:
      'Unifies evidential Bayesian sampling with multi-teacher distillation in single-stage continuous TTS, making zero-shot speech synthesis markedly more stable.',
    teaser: '/teasers/belle-tts.svg',
    primaryUrl: 'https://arxiv.org/abs/2510.24372',
    links: {
      arxiv: 'https://arxiv.org/abs/2510.24372',
    },
    bibtex: `@article{zhang2025bayesian,
  title={Bayesian Speech Synthesizers Can Learn from Multiple Teachers},
  author={Zhang, Ziyang and Gao, Yifan and Xu, Xuenan and Li, Baoxiang and Wu, Wen and Zhang, Chao},
  journal={arXiv preprint arXiv:2510.24372},
  year={2025}
}`,
  },
  {
    id: 'speechwellness-interspeech2025',
    title: 'Leveraging Large Language Models for Spontaneous Speech-Based Suicide Risk Detection',
    authors: ['Yifan Gao', 'Jiao Fu', 'Long Guo', 'Hong Liu'],
    venue: 'Interspeech 2025',
    venueTone: 'green',
    highlight: '🏆 1st / 188',
    categories: ['Speech Health'],
    summary:
      'Pairs acoustic representations with interpretable LLM semantic reasoning on spontaneous speech, outperforming the official baseline by 23% to rank 1st out of 188.',
    teaser: '/teasers/speechwellness.svg',
    primaryUrl: 'https://www.isca-archive.org/interspeech_2025/gao25e_interspeech.html',
    links: {
      paper: 'https://www.isca-archive.org/interspeech_2025/gao25e_interspeech.html',
    },
    bibtex: `@inproceedings{gao2025leveraging,
  title={Leveraging Large Language Models for Spontaneous Speech-Based Suicide Risk Detection},
  author={Gao, Yifan and Fu, Jiao and Guo, Long and Liu, Hong},
  booktitle={Proc. Interspeech},
  year={2025}
}`,
  },
  {
    id: 'process-icassp2025',
    title: "Leveraging Multimodal Methods and Spontaneous Speech for Alzheimer's Disease Identification",
    authors: ['Yifan Gao', 'Long Guo', 'Hong Liu'],
    venue: 'IEEE ICASSP 2025',
    venueTone: 'amber',
    highlight: '🏆 Oral · 1st / 106',
    categories: ['Speech Health'],
    summary:
      'Aligns spontaneous acoustic prosody and linguistic semantics in a unified temporal architecture, lifting F1 by 10% over baseline to win 1st place and an invited Oral.',
    teaser: '/teasers/process.svg',
    primaryUrl: 'https://ieeexplore.ieee.org/document/10887657',
    links: {
      paper: 'https://ieeexplore.ieee.org/document/10887657',
    },
    bibtex: `@inproceedings{gao2025multimodal,
  title={Leveraging Multimodal Methods and Spontaneous Speech for Alzheimer's Disease Identification},
  author={Gao, Yifan and Guo, Long and Liu, Hong},
  booktitle={IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
  year={2025}
}`,
  },
];
