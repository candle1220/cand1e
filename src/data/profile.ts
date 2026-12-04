export interface NewsItem {
  date: string;
  content: string;
  link?: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  org: string;
  detail?: string;
}

export interface Profile {
  /** 英文/拼音名，同时用于自动加粗论文作者栏中的本人姓名 */
  name: string;
  /** 可选中文名（留空则不显示） */
  chineseName?: string;
  /** 头像占位缩写（当你放入真实头像 public/avatar.jpg 后可配置 avatar 字段） */
  initials: string;
  /** 真实头像路径，例如 '/avatar.jpg'；留空则显示极简字母徽章 */
  avatar?: string;
  /** 个人定位短标签 */
  statusBadge: string;
  /** 身份与单位 */
  role: string;
  affiliation: string;
  location: string;
  /** 首屏大字报式核心研究主张 */
  headline: string;
  /** 个人简介段落（支持简洁 HTML 加粗） */
  bio: string[];
  /** 研究方向关键词 */
  researchInterests: string[];
  /** 站点元数据 */
  siteTitle: string;
  siteDescription: string;
  /** 外部学术与社交链接（留空的项目会自动隐藏） */
  links: {
    email?: string;
    scholar?: string;
    github?: string;
    orcid?: string;
    x?: string;
    cv?: string;
  };
  /** 近期动态 News */
  news: NewsItem[];
  /** 教育与科研经历 */
  education: TimelineItem[];
  /** 学术服务与荣誉 */
  honors: string[];
}

// =========================================================================
// TODO: 把下面的个人信息替换为你的真实资料，保存后 git push 即可自动更新上线
// =========================================================================
export const profile: Profile = {
  name: 'Your Name',
  chineseName: '',
  initials: 'YN',
  avatar: '', // 放入 public/avatar.jpg 后改成 '/avatar.jpg'
  statusBadge: 'AI RESEARCHER · SPEECH & MULTIMODAL REASONING',
  role: 'M.S. Student / AI Researcher',
  affiliation: 'Your University / Lab',
  location: 'China',
  headline: 'Building context-aware speech & multimodal intelligence.',
  bio: [
    'I am an AI researcher focusing on <strong>speech understanding, multimodal foundation models, and contextual reasoning</strong>. My work investigates how acoustic signals and linguistic context interact in real-world recognition and cognitive analysis tasks.',
    'Previously, I worked on open-source benchmarks and multimodal acoustic-linguistic frameworks published at leading speech conferences such as <strong>Interspeech</strong> and <strong>ICASSP</strong>.',
  ],
  researchInterests: [
    'Speech Recognition & Understanding',
    'Implicit Context Modeling',
    'Multimodal LLMs',
    'Self-Supervised Speech Representations',
  ],
  siteTitle: 'Your Name — AI Researcher',
  siteDescription:
    'Personal academic homepage featuring research, publications, open-source benchmarks, and CV.',
  links: {
    email: 'mailto:hello@yourdomain.com',
    scholar: 'https://scholar.google.com/',
    github: 'https://github.com/candle1220',
    orcid: '',
    x: '',
    cv: '/cv.pdf', // 把简历 PDF 放到 public/cv.pdf 即可直接下载
  },
  news: [
    {
      date: '2026.03',
      content: 'Released open-source benchmark and evaluation toolkit on GitHub.',
    },
    {
      date: '2025.08',
      content: 'One first-author paper accepted to Interspeech 2025.',
    },
    {
      date: '2025.04',
      content: 'Presented our speech representation work at IEEE ICASSP 2025.',
    },
  ],
  education: [
    {
      period: '2023 – 2026',
      role: 'M.S. in Computer Science / Artificial Intelligence',
      org: 'Your University',
      detail: 'Research on speech processing, multimodal learning, and contextual ASR.',
    },
    {
      period: '2019 – 2023',
      role: 'B.E. in Computer Science and Technology',
      org: 'Your Undergraduate University',
      detail: 'Core coursework in machine learning, algorithms, and computer systems.',
    },
  ],
  // TODO: 替换为你的真实奖学金、荣誉或审稿服务
  honors: [
    'National Scholarship / Academic Excellence Award',
    'Reviewer & Volunteer for Speech & AI Conferences',
  ],
};
