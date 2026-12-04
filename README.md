# 学术主页 (Academic Homepage)

基于 **Astro 4 + Tailwind CSS** 构建的个人学术主页，默认采用 **DeepMind / OpenAI 克制暗黑科技风**，支持右上角一键切换 **Anthropic / Thinking Machines 暖调出版物浅色模式**，论文区结合 **Jon Barron 经典悬停缩略图切换**、分类筛选与一键复制 BibTeX。

## 本地开发与维护

```bash
npm install
npm run dev       # 本地预览 (默认 http://localhost:4321)
npm run build     # 生产构建，输出到 dist/
```

## 日常更新只需改 3 个文件

| 想改的内容 | 文件路径 |
| --- | --- |
| 姓名、简介、头像、链接、News、教育经历、荣誉 | `src/data/profile.ts` |
| 科研论文（标题、作者、会议、摘要、配图、BibTeX） | `src/data/publications.ts` |
| 开源项目 / Benchmark | `src/data/projects.ts` |

- **放个人头像**：把照片放到 `public/avatar.jpg`，然后在 `src/data/profile.ts` 把 `avatar` 设为 `'/avatar.jpg'`。
- **放个人简历**：把 PDF 放到 `public/cv.pdf`，导航栏 `CV ↗` 会自动指向它。
- **放论文配图**：放到 `public/teasers/` 下（支持 `.png` / `.jpg` / `.webp` / `.svg`），在 `src/data/publications.ts` 中填 `teaser` 和 `teaserHover`。
- **更新域名**：在 `astro.config.mjs` 中把 `site` 改为你的新域名（例如 `https://yourdomain.com`）。

## 部署与阿里云域名绑定

详见 [DEPLOY.md](./DEPLOY.md)。
