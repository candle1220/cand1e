export interface NewsItem {
  date: string;
  content: string;
  link?: string;
}

export interface AwardItem {
  rank: string;
  title: string;
  venue: string;
  metric: string;
  summary: string;
  /** 官方比赛主页链接 */
  homepage: string;
}

export interface BackgroundItem {
  period: string;
  org: string;
  role: string;
}

export interface Profile {
  /** 站点显示昵称（顶栏、首屏、标题、页脚） */
  displayName: string;
  /** 论文作者真实姓名（仅用于在论文作者栏中自动加粗高亮） */
  authorName: string;
  avatar: string;
  affiliation: string;
  bio: string;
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
  displayName: 'Cand1e',
  authorName: 'Yifan Gao',
  avatar: '/avatar.jpg',
  affiliation: 'OPPO AI Center · Speech & Audio AI',
  bio: 'Speech & Audio AI researcher at <strong>OPPO AI Center</strong> (M.S. in CS, Sichuan University; previously interned at <strong>Shanghai AI Laboratory</strong>). Focused on contextual speech recognition, audio deepfake detection, speech synthesis, and speech health.',
  siteTitle: 'Cand1e — Speech & Audio AI',
  siteDescription:
    'Academic homepage of Cand1e — research in contextual ASR, audio deepfake detection, speech synthesis, and clinical speech intelligence.',
  links: {
    scholar: 'https://scholar.google.com/citations?user=0AYvN4IAAAAJ',
    github: 'https://github.com/candle1220',
    email: 'mailto:486203604@qq.com',
  },
  news: [
    {
      date: '2026.09',
      content: 'Released HearInContext, an open bilingual ASR benchmark.',
      link: 'https://arxiv.org/abs/2609.18680',
    },
    {
      date: '2026.08',
      content: '1st Place in ACM MM 2026 AT-ADD Track 2 (96.10% Macro-F1).',
      link: 'https://at-add.com',
    },
    {
      date: '2026.01',
      content: 'DSTC-Net accepted to IEEE Signal Processing Letters.',
      link: 'https://arxiv.org/abs/2502.13064',
    },
    {
      date: '2025.08',
      content: '1st Place in Interspeech SpeechWellness (1/188) & ICASSP PROCESS (1/106).',
      link: 'https://speechwellness.github.io/',
    },
  ],
  awards: [
    {
      rank: '1st Place',
      title: 'AT-ADD Grand Challenge (Track 2)',
      venue: 'ACM MM 2026',
      metric: '96.10% Macro-F1',
      summary: 'All-type audio deepfake detection across speech, sound, singing, and music.',
      homepage: 'https://at-add.com',
    },
    {
      rank: '1st / 188',
      title: 'The 1st SpeechWellness Challenge',
      venue: 'Interspeech 2025',
      metric: '+23% vs. Baseline',
      summary: '72 global teams · interpretable LLM semantic cues from spontaneous speech.',
      homepage: 'https://speechwellness.github.io/',
    },
    {
      rank: '1st / 106',
      title: 'PROCESS Signal Processing Challenge',
      venue: 'IEEE ICASSP 2025',
      metric: '+10% F1 · Oral',
      summary: '37 global teams · multimodal spontaneous-speech cognitive decline prediction.',
      homepage: 'https://processchallenge.github.io/',
    },
  ],
  background: [
    {
      period: '2026 – Present',
      org: 'OPPO AI Center',
      role: 'Speech & Audio AI Researcher',
    },
    {
      period: '2025 – 2026',
      org: 'Shanghai AI Laboratory',
      role: 'Speech LLM Algorithm Intern',
    },
    {
      period: '2023 – 2026',
      org: 'Sichuan University',
      role: 'M.S. in Computer Science and Technology',
    },
    {
      period: '2018 – 2022',
      org: 'Sichuan University',
      role: 'B.E. in Instrument Science and Technology',
    },
  ],
};
