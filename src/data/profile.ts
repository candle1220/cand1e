export interface NewsItem {
  date: string;
  content: string;
  link?: string;
}

export interface AwardItem {
  rank: string;
  title: string;
  venue: string;
  year: string;
  metric: string;
  detail: string;
  link?: string;
}

export interface BackgroundItem {
  period: string;
  role: string;
  org: string;
  detail?: string;
}

export interface Profile {
  /** 英文名（自动在论文作者栏中加粗下划线高亮） */
  name: string;
  chineseName?: string;
  initials: string;
  /** 可选头像路径，例如 '/avatar.jpg'；留空时采用极简无头像排版 */
  avatar?: string;
  affiliation: string;
  tagline: string;
  bio: string[];
  siteTitle: string;
  siteDescription: string;
  links: {
    scholar?: string;
    github?: string;
    email?: string;
  };
  news: NewsItem[];
  awards: AwardItem[];
  background: BackgroundItem[];
}

export const profile: Profile = {
  name: 'Yifan Gao',
  chineseName: '高一凡',
  initials: 'YG',
  avatar: '',
  affiliation: 'OPPO AI Center · Speech & Audio AI',
  tagline: 'Researching speech recognition, audio deepfake detection, speech synthesis, and clinical speech intelligence.',
  bio: [
    'I am a speech & audio AI researcher at <strong>OPPO AI Center</strong>. Previously, I received my M.S. in Computer Science and Technology from <strong>Sichuan University</strong> (2026) and worked as a Speech LLM Research Intern at <strong>Shanghai AI Laboratory</strong>.',
    'My research focuses on <strong>contextual speech recognition</strong>, <strong>all-type audio deepfake detection</strong>, <strong>speech generation</strong>, and <strong>multimodal speech health</strong>, with first-author publications in ACM MM, ICASSP, Interspeech, and IEEE Signal Processing Letters.',
  ],
  siteTitle: 'Yifan Gao — Speech & Audio AI Researcher',
  siteDescription:
    'Academic homepage of Yifan Gao (高一凡), Speech & Audio AI Researcher at OPPO AI Center. Publications, benchmarks, and international challenge awards.',
  links: {
    scholar: 'https://scholar.google.com/citations?user=0AYvN4IAAAAJ',
    github: 'https://github.com/candle1220',
    email: 'mailto:486203604@qq.com',
  },
  news: [
    {
      date: '2026.09',
      content: 'Released HearInContext, an open bilingual benchmark for implicit context in ASR.',
      link: 'https://github.com/OPPO-Mente-Lab/HearInContext',
    },
    {
      date: '2026.08',
      content: 'Won 1st Place in ACM MM 2026 AT-ADD Track 2 (96.10% Macro-F1); paper accepted to ACM MM 2026.',
      link: 'https://doi.org/10.1145/3767308.3836630',
    },
    {
      date: '2026.01',
      content: 'DSTC-Net accepted to IEEE Signal Processing Letters.',
      link: 'https://doi.org/10.1109/LSP.2026.3655341',
    },
    {
      date: '2025.08',
      content: 'Won 1st Place (1/188) in Interspeech 2025 SpeechWellness Challenge & 1st Place (1/106) in ICASSP 2025 PROCESS Challenge.',
    },
  ],
  awards: [
    {
      rank: '1st Place',
      title: 'AT-ADD Grand Challenge (Track 2) — Champion',
      venue: 'ACM Multimedia 2026',
      year: '2026',
      metric: '96.10% Macro-F1',
      detail:
        'Ranked 1st on the final leaderboard for All-Type Audio Deepfake Detection across speech, environmental sound, singing voice, and music via hidden-domain routing.',
      link: 'https://doi.org/10.1145/3767308.3836630',
    },
    {
      rank: '1st / 188',
      title: 'The 1st SpeechWellness Challenge — Champion',
      venue: 'Interspeech 2025',
      year: '2025',
      metric: '+23% over Baseline',
      detail:
        'Ranked 1st among 72 global teams and 188 submitted models (organized by Tsinghua University & Shanghai AI Lab) using interpretable LLM semantic features from spontaneous speech.',
      link: 'https://speechwellness.github.io/',
    },
    {
      rank: '1st / 106',
      title: 'PROCESS Signal Processing Grand Challenge — Champion',
      venue: 'IEEE ICASSP 2025',
      year: '2025',
      metric: '+10% F1 · Oral',
      detail:
        'Ranked 1st among 37 teams and 106 models (organized by Univ. of Sheffield & Univ. of Edinburgh) on spontaneous-speech cognitive decline prediction; invited for Oral & Poster.',
      link: 'https://processchallenge.github.io/finalresults',
    },
  ],
  background: [
    {
      period: '2026 – Present',
      role: 'Speech & Audio AI Researcher',
      org: 'OPPO AI Center',
      detail: 'Contextual speech recognition (HearInContext) and all-type audio deepfake detection.',
    },
    {
      period: '2025 – 2026',
      role: 'Speech LLM Algorithm Intern',
      org: 'Shanghai AI Laboratory',
      detail: 'Co-authored BELLE-TTS (Bayesian multi-teacher speech synthesis) and speech-LLM pathology understanding.',
    },
    {
      period: '2023 – 2026',
      role: 'M.S. in Computer Science and Technology',
      org: 'Sichuan University · College of Computer Science',
    },
    {
      period: '2018 – 2022',
      role: 'B.E. in Instrument Science and Technology',
      org: 'Sichuan University · College of Mechanical Engineering',
    },
  ],
};
