# 部署与阿里云域名配置指南

推荐使用 **GitHub + Cloudflare Pages**（免费不限流量、国内访问相对稳定、自动 HTTPS、无需备案），或者 **GitHub + Vercel**。

---

## 第一步：新建 GitHub 仓库并推送代码

1. 打开 https://github.com/new
2. 仓库名建议填 `academic-homepage`（或你喜欢的名字），保持 **Public**（或 Private，Cloudflare Pages / Vercel 都支持），**不要**勾选 Add a README / .gitignore（本地已有完整文件）。
3. 创建后复制仓库地址，在 `D:\学术主页` 目录下执行：

```bash
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

---

## 第二步：接入托管平台（二选一，推荐方案 A）

### 方案 A：Cloudflare Pages（推荐，国内访问较稳 + 免费不限流量）

1. 登录 https://dash.cloudflare.com → 左侧进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选中你刚建的 GitHub 仓库。
3. 构建配置填写：
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable**（可选但建议）: `NODE_VERSION` = `18` 或 `20`
4. 点击 **Save and Deploy**，约 1 分钟后会生成一个 `*.pages.dev` 临时地址。

#### 绑定阿里云新域名到 Cloudflare Pages（最省心做法：NS 托管）
1. 在 Cloudflare 首页点 **Add a domain**，输入你在阿里云买的新域名，选 **Free（免费）** 套餐。
2. Cloudflare 会给你 **2 个 DNS 服务器地址**（例如 `xxx.ns.cloudflare.com` 和 `yyy.ns.cloudflare.com`）。
3. 打开 **阿里云控制台 → 域名 → 找到你的新域名 → 管理 → DNS 修改 → 修改 DNS 服务器**，把那 2 个 Cloudflare NS 填进去保存。
4. 等几分钟生效后，回到 Cloudflare Pages 项目 → **Custom domains** → 输入你的新域名（以及可选的 `www.你的域名`），Cloudflare 会**自动添加 DNS 记录并签发免费 HTTPS 证书**。

---

### 方案 B：Vercel（操作极简，不改阿里云 DNS 服务器）

1. 登录 https://vercel.com → **Add New Project** → 导入你的 GitHub 仓库。
2. Vercel 会自动识别为 Astro，直接点 **Deploy**。
3. 部署完成后进入项目 **Settings → Domains**，添加你的新域名（例如 `yourdomain.com` 和 `www.yourdomain.com`）。
4. 去 **阿里云控制台 → 云解析 DNS → 解析设置**，按 Vercel 页面提示添加记录（通常为）：
   - 记录类型 `A`，主机记录 `@`，记录值 `76.76.21.21`（以你 Vercel 后台最新显示的 IP 为准）
   - 记录类型 `CNAME`，主机记录 `www`，记录值 `cname.vercel-dns.com`（以 Vercel 后台显示为准）
5. 等待几分钟 DNS 生效，Vercel 自动签发免费 SSL 证书并开启 `https://`。

---

## 第三步：后续如何更新网站？

以后每次新增论文或改个人简介，只需要：
1. 编辑 `src/data/profile.ts` 或 `src/data/publications.ts`
2. 执行：
   ```bash
   git add .
   git commit -m "update publications"
   git push
   ```
Cloudflare Pages / Vercel 会在几十秒内自动重新构建并更新到你的域名。
