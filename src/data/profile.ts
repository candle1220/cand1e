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
  affiliation: 'OPPO AI Center · Speech Recognition & Interaction',
  bio: 'Researcher at <strong>OPPO AI Center</strong> (M.S. in CS, Sichuan University; previously interned at <strong>Shanghai AI Laboratory</strong>). Focused on <strong>speech recognition</strong> and <strong>spoken interaction</strong>.',
  siteTitle: 'Cand1e — Speech Recognition & Interaction',
  siteDescription:
    'Academic homepage of Cand1e — focused on speech recognition and spoken interaction.',
  links: {
    scholar: 'https://scholar.google.com/citations?user=0AYvN4IAAAAJ',
    github: 'https://github.com/candle1220',
    email: 'mailto:486203604@qq.com',
  },
  news: [
    {
      date: '2026.09',
      content: '🎉 Released HearInContext benchmark (arXiv:2609.18680).',
      link: 'https://arxiv.org/abs/2609.18680',
    },
    {
      date: '2026.07',
      content: '🎉 Hidden-Domain Routing accepted to ACM MM 2026.',
      link: 'https://doi.org/10.1145/3767308.3836630',
    },
    {
      date: '2026.06',
      content: '🏆 1st Place in ACM MM 2026 AT-ADD Track 2 (96.10% Macro-F1).',
      link: 'https://at-add.com',
    },
    {
      date: '2026.01',
      content: '🎉 DSTC-Net accepted to IEEE Signal Processing Letters.',
      link: 'https://doi.org/10.1109/LSP.2026.3655341',
    },
    {
      date: '2025.05',
      content: '🎉 Paper accepted to Interspeech 2025.',
      link: 'https://www.isca-archive.org/interspeech_2025/gao25e_interspeech.html',
    },
    {
      date: '2025.02',
      content: '🏆 1st Place (1/188) in Interspeech SpeechWellness Challenge.',
      link: 'https://speechwellness.github.io/',
    },
    {
      date: '2025.01',
      content: '🎉 Paper accepted to IEEE ICASSP 2025 (Oral).',
      link: 'https://ieeexplore.ieee.org/document/10887657',
    },
    {
      date: '2024.12',
      content: '🏆 1st Place (1/106) in ICASSP 2025 PROCESS Challenge.',
      link: 'https://processchallenge.github.io/',
    },
  ],
  awards: [
    {
      rank: '🏆 1st Place',
      title: 'AT-ADD Challenge (Track 2)',
      venue: 'ACM MM 2026',
      metric: '96.10% Macro-F1',
      summary: 'All-type audio deepfake detection across speech, sound, singing, and music.',
      homepage: 'https://at-add.com',
    },
    {
      rank: '🏆 1st / 188',
      title: 'The 1st SpeechWellness Challenge',
      venue: 'Interspeech 2025',
      metric: '+23% vs. Baseline',
      summary: '72 global teams · interpretable LLM semantic cues from spontaneous speech.',
      homepage: 'https://speechwellness.github.io/',
    },
    {
      rank: '🏆 1st / 106',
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
