export type VenueTone = 'blue' | 'green' | 'amber';

export interface Publication {
  id: string;
  title: string;
  /** 作者列表，与 profile.name 一致的名字会自动加粗下划线 */
  authors: string[];
  venue: string;
  venueShort: string;
  venueTone?: VenueTone;
  year: number;
  highlight?: string;
  categories: string[];
  selected: boolean;
  summary: string;
  abstract: string;
  teaser: string;
  teaserHover?: string;
  links: {
    paper?: string;
    arxiv?: string;
    code?: string;
    dataset?: string;
    project?: string;
    slides?: string;
    poster?: string;
  };
  bibtex: string;
}

export const publications: Publication[] = [
  {
    id: 'atadd-mm2026',
    title: 'Hidden-Domain Routing for All-Type Audio Deepfake Detection',
    authors: ['Yifan Gao', 'Yao Tian', 'Hongbin Suo', 'Haonan Lu'],
    venue: 'Proceedings of the 34th ACM International Conference on Multimedia (ACM MM 2026)',
    venueShort: "ACM MM '26",
    venueTone: 'blue',
    year: 2026,
    highlight: 'AT-ADD 1st Place',
    categories: ['ASR & Audio'],
    selected: true,
    summary:
      'Routes heterogeneous audio (speech, sound, singing, music) via an AudioType-BEATs router to specialized Speech-XLSR and EAT experts, winning 1st place on AT-ADD Track 2 (96.10% Macro-F1).',
    abstract:
      'All-type audio deepfake detection requires verifying authenticity across diverse audio domains without knowing the audio type at inference time. We formulate this as a hidden audio-domain condition problem and propose a closed-condition routed framework pairing an AudioType-BEATs-6s router with specialized Speech-XLSR and EAT-based general-audio expert branches with branch-local score interpretation, achieving 96.10% Macro-F1 and 1st place on the ACM MM 2026 AT-ADD Track 2 leaderboard.',
    teaser: '/teasers/paper1.svg',
    teaserHover: '/teasers/paper1-hover.svg',
    links: {
      paper: 'https://doi.org/10.1145/3767308.3836630',
      arxiv: 'https://arxiv.org/abs/2608.00493',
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
    venue: 'arXiv preprint arXiv:2609.18680',
    venueShort: 'arXiv 2026',
    venueTone: 'blue',
    year: 2026,
    highlight: 'Benchmark',
    categories: ['ASR & Audio'],
    selected: true,
    summary:
      'A bilingual (Mandarin-English) benchmark of 3,764 semantic test cases probing whether ASR and speech-LLM models resolve homophones using implicit conversational context.',
    abstract:
      'We introduce HearInContext, a bilingual Mandarin-English benchmark comprising 3,764 semantic test cases that compare identical speech across No-context, Implicit context, Explicit context, and Unrelated context controls. Experiments show that fine-tuning speech models such as Qwen3-ASR-1.7B substantially improves implicit-context target recall while keeping general ASR CER/WER changes on AISHELL-1 and LibriSpeech below 0.1%.',
    teaser: '/teasers/paper2.svg',
    teaserHover: '/teasers/paper2-hover.svg',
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
    venue: 'IEEE Signal Processing Letters (SPL)',
    venueShort: "IEEE SPL '26",
    venueTone: 'blue',
    year: 2026,
    highlight: 'Journal',
    categories: ['Speech Health'],
    selected: true,
    summary:
      'Proposes DSTC-Net to jointly model fine-grained local acoustic segments and long-range conversational time context for speech-based Alzheimer’s disease detection.',
    abstract:
      'Early speech-based detection of Alzheimer’s disease requires capturing subtle local acoustic anomalies alongside global discourse dynamics across long recordings. We present a Dual-Stage Time-Context Network (DSTC-Net) that integrates segment-level self-supervised speech features with global temporal context aggregation, achieving strong gains on spontaneous speech benchmarks.',
    teaser: '/teasers/paper3.svg',
    teaserHover: '/teasers/paper3-hover.svg',
    links: {
      paper: 'https://doi.org/10.1109/LSP.2026.3655341',
      arxiv: 'https://arxiv.org/abs/2502.13064',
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
    venue: 'arXiv preprint arXiv:2510.24372',
    venueShort: 'arXiv 2025',
    venueTone: 'blue',
    year: 2025,
    categories: ['Speech Generation'],
    selected: true,
    summary:
      'Explores Bayesian evidential sampling and multi-teacher distillation on single-stage continuous speech synthesis (BELLE-TTS) to strengthen zero-shot robustness.',
    abstract:
      'Building on single-stage continuous autoregressive speech synthesis, we introduce Bayesian evidential sampling coupled with multi-teacher distillation to improve uncertainty calibration and zero-shot synthesis robustness across diverse speaker and linguistic conditions.',
    teaser: '/teasers/paper4.svg',
    teaserHover: '/teasers/paper4-hover.svg',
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
    venue: 'Proc. Interspeech 2025',
    venueShort: "Interspeech '25",
    venueTone: 'green',
    year: 2025,
    highlight: '1st / 188',
    categories: ['Speech Health'],
    selected: true,
    summary:
      'Combines interpretable LLM-extracted semantic cues with acoustic features from spontaneous speech, winning 1st place out of 188 submissions (+23% over baseline) in SpeechWellness.',
    abstract:
      'We propose an interpretable speech-and-language framework for adolescent suicide risk detection in the 1st SpeechWellness Challenge at Interspeech 2025. By leveraging large language models to extract structured psychological and semantic cues alongside acoustic representations, our system outperforms the official baseline by 23% and secures 1st place among 72 teams (188 models).',
    teaser: '/teasers/paper5.svg',
    teaserHover: '/teasers/paper5-hover.svg',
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
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP 2025)',
    venueShort: "ICASSP '25",
    venueTone: 'amber',
    year: 2025,
    highlight: 'Oral · 1st / 106',
    categories: ['Speech Health'],
    selected: true,
    summary:
      'A multimodal temporal modeling pipeline for cognitive decline identification from spontaneous speech, winning 1st place out of 106 submissions (+10% F1) and invited for Oral presentation.',
    abstract:
      'In the IEEE ICASSP 2025 PROCESS Signal Processing Grand Challenge, we design an end-to-end multimodal temporal modeling framework combining spontaneous speech acoustics and transcribed linguistic representations. Our approach improves F1 by 10% over the official baseline, ranking 1st among 37 teams (106 models) with an invited Oral and Poster presentation.',
    teaser: '/teasers/paper6.svg',
    teaserHover: '/teasers/paper6-hover.svg',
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
