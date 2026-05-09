# HourlySalary.org — Cloudflare 部署完整指南

> 你已经买了域名（Spaceship）、代码已就绪。本文档从头到尾手把手教你上线。

---

## 目录

1. [注册 Cloudflare 账号](#1-注册-cloudflare-账号)
2. [在 Cloudflare 添加网站（添加域名）](#2-在-cloudflare-添加网站)
3. [回到 Spaceship 修改 Nameservers（关键步骤）](#3-回到-spaceship-修改-nameservers)
4. [用 Cloudflare Pages 托管网站](#4-用-cloudflare-pages-托管网站)
5. [绑定自定义域名到 Cloudflare Pages](#5-绑定自定义域名到-cloudflare-pages)
6. [启用 HTTPS / SSL](#6-启用-https--ssl)
7. [设置 Google Analytics（GA4）](#7-设置-google-analytics-ga4)
8. [提交 Google Search Console](#8-提交-google-search-console)
9. [上线验证清单](#9-上线验证清单)

---

## 1. 注册 Cloudflare 账号

1. 打开 https://dash.cloudflare.com/sign-up
2. 输入你的邮箱（推荐用 Gmail）和密码
3. 点击 **Create Account**
4. 验证邮箱（Cloudflare 会发一封确认邮件）
5. 登录后你会看到 Cloudflare Dashboard（控制面板）

---

## 2. 在 Cloudflare 添加网站

1. 登录 Cloudflare Dashboard
2. 点击 **Add site**（添加站点）按钮
3. 输入你的域名：`hourlysalary.org`
4. 点击 **Add site**
5. 选择方案：
   - 选择 **Free**（免费版就够用了，有 CDN、SSL、DDoS 防护）
   - 点击 **Continue**
6. Cloudflare 会自动扫描你的 DNS 记录
   - 因为现在还没有做任何解析，扫描结果应该是空的
   - **暂时不需要添加任何 DNS 记录**，等后面部署 Pages 时会自动处理
   - 点击 **Continue**

---

## 3. 回到 Spaceship 修改 Nameservers

> ⚠️ **这是最关键的一步**。只有改了 Nameservers，Cloudflare 才能接管你的域名流量。

### 什么是 Nameserver？
简单说：Nameserver 告诉互联网"这个域名的 DNS 由谁管理"。默认 Spaceship 用自己的 Nameserver，你需要改成 Cloudflare 的。

### 操作步骤

1. **从 Cloudflare 获取你的 Nameservers**
   - Cloudflare 会给你两个 Nameserver 地址，格式类似：
     - `dana.ns.cloudflare.com`
     - `matt.ns.cloudflare.com`
   - （你的实际地址可能不同，以 Cloudflare 显示为准）
   - **复制这两个地址**

2. **登录 Spaceship**
   - 打开 https://www.spaceship.com/
   - 登录你的账号

3. **进入域名管理**
   - 找到 **Domains** → **My Domains**
   - 点击 `hourlysalary.org` 进入管理页面

4. **修改 Nameservers**
   - 找到 **Nameservers** 或 **DNS Management** 设置
   - 选择 **Custom Nameservers**（自定义 Nameservers）
   - 删除默认的 Spaceship Nameservers
   - 输入 Cloudflare 给你的那两个地址（例如 `dana.ns.cloudflare.com` 和 `matt.ns.cloudflare.com`）
   - 保存

5. **回到 Cloudflare 点击 "Check nameservers"**
   - Cloudflare 会检测 Nameserver 是否已更改
   - **生效时间**：通常几分钟到几小时，最长 24-48 小时
   - 一旦 Cloudflare 检测到更改，你的域名状态会从 **Pending** 变成 **Active**
   - 你会收到 Cloudflare 的确认邮件

> 💡 **在等待 Nameserver 生效期间，你可以先进行第 4 步（部署代码）**，不冲突。

---

## 4. 用 Cloudflare Pages 托管网站

Cloudflare Pages 是 Cloudflare 的静态网站托管服务，**免费版包含**：
- 无限制带宽
- 全球 330+ 节点 CDN
- 自动 HTTPS
- 自定义域名
- 无限站点

### 方式一：直接上传文件（推荐，最简单）

1. 登录 Cloudflare Dashboard
2. 左侧菜单点击 **Workers & Pages**
3. 点击 **Pages** 标签（如果没看到就点 Workers & Pages 进入再切换）
4. 点击 **Create application** → **Pages** 标签 → **Upload assets**（直接上传）
5. **Project name**：输入 `hourlysalary-calculator`（任意名称）
6. 点击 **上传文件**：
   - 把以下文件**直接拖拽**到上传区域（不要打包 zip）：
     - `index.html`
     - `og-image.svg`
     - `manifest.json`
     - `sw.js`
     - `icon-192.svg`
     - `icon-512.svg`
     - `sitemap.xml`
     - `robots.txt`
   - ⚡ **不要**上传旧版本的 html（如 gemini-code-v6 等）
7. 点击 **Deploy**
8. 部署完成后，Cloudflare 会给你一个临时域名：
   - 格式：`https://hourlysalary-calculator.pages.dev`
   - **点击这个链接测试**，确认网站能正常打开、功能正常

### 方式二：连接 GitHub 仓库（自动部署）

如果你会用 Git，这种方式更方便——以后修改代码只需 push 到 GitHub，Cloudflare 会自动部署。

1. 将代码推送到 GitHub 仓库（公开或私有都可以）
2. 在 Cloudflare Pages 点击 **Create application** → **Connect to Git**
3. 授权 GitHub，选择你的仓库
4. **Build settings**：
   - Framework preset：**None**
   - Build command：留空（不需要构建）
   - Build output directory：留空或用 `/`
5. 点击 **Deploy**

---

## 5. 绑定自定义域名到 Cloudflare Pages

部署成功后，你的网站还在 `xxx.pages.dev`，需要绑定 `hourlysalary.org`。

1. 进入刚才部署的 Pages 项目
2. 点击顶部 **Custom domains** 标签
3. 点击 **Set up a custom domain**
4. 输入：`hourlysalary.org`
5. 点击 **Continue**
6. Cloudflare 会自动添加 DNS 记录（**不需要手动添加**）
7. 等待 DNS 生效（通常 1-5 分钟）
8. 生效后，访问 https://hourlysalary.org 应该能看到你的网站

> 💡 Cloudflare Pages 会自动创建一条 CNAME 记录指向 `hourlysalary-calculator.pages.dev`，这就是为什么之前第 2 步不需要手动加 DNS 记录。

---

## 6. 启用 HTTPS / SSL

Cloudflare 默认会自动启用 SSL，但确认一下：

1. 在 Cloudflare Dashboard 选择 `hourlysalary.org`
2. 左侧菜单点击 **SSL/TLS**
3. 确保 **Full (strict)** 或 **Flexible** 被选中
   - **Full (strict)**：最安全，推荐
   - **Flexible**：如果你的服务器本身没有 SSL（但 Cloudflare Pages 有，所以选 Full）
4. 开启 **Always Use HTTPS**（强制 HTTPS）
5. 开启 **Automatic HTTPS Rewrites**（自动将 HTTP 链接重写为 HTTPS）

---

## 7. 设置 Google Analytics（GA4）

> ⚠️ 当前 `index.html` 中的 GA4 代码是**注释掉的**，需要先设置好再取消注释。

### 7.1 创建 GA4 账号

1. 打开 https://analytics.google.com/
2. 用 Google 账号登录（推荐用 `hdh236689198@gmail.com`）
3. 点击 **开始衡量**（Start measuring）
4. **账号名称**：`Hourly Salary Calculator` 或任意名称
5. **数据共享设置**：按需要选择（默认即可）
6. 点击 **下一步**

### 7.2 创建数据流

1. 点击 **创建数据流** → **Web**
2. **网站网址**：`https://hourlysalary.org`
3. **数据流名称**：`Hourly Salary Website`
4. 点击 **创建数据流**
5. 你会看到一个 **测量 ID**，格式为 `G-XXXXXXXXXX`
6. **复制这个 ID**

### 7.3 修改 index.html

找到 `index.html` 中大约第 187-196 行的 GA4 代码：

```html
<!-- Google Analytics placeholder — uncomment and add your GA4 ID before going live -->
<!--
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
</script>
-->
```

修改为：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-你的真实ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-你的真实ID');
</script>
```

具体操作：
1. 删除第一行的 `<!--`（注释开始）
2. 删除最后一行的 `-->`（注释结束）
3. 将两处 `G-XXXXXXXXXX` 替换为你的真实测量 ID

### 7.4 验证

1. 重新部署网站（重新上传文件到 Cloudflare Pages）
2. 访问 https://hourlysalary.org
3. 回到 Google Analytics → **实时** → 应该能看到自己

---

## 8. 提交 Google Search Console

让 Google 收录你的网站。

### 8.1 添加资源

1. 打开 https://search.google.com/search-console/
2. 用同一个 Google 账号登录
3. **资源类型**：选择 **域名**
4. 输入：`hourlysalary.org`
5. 点击 **继续**

### 8.2 验证所有权

因为你的 DNS 由 Cloudflare 管理，验证非常简单：

1. Google 会给你一条 **TXT 记录**，类似：
   ```
   google-site-verification=xxxxxxxxxxxxxxxxxxxx
   ```
2. 打开 Cloudflare Dashboard → 选择 `hourlysalary.org`
3. 左侧菜单 → **DNS** → **Records**
4. 点击 **Add record**
5. 选择类型：`TXT`
6. **Name**：留空或 `@`
7. **Value**：粘贴 Google 给你的那串验证码
8. **TTL**：Auto
9. 点击 **Save**
10. 回到 Google Search Console，点击 **验证**
11. ✅ 完成！

### 8.3 提交 Sitemap

1. 在 Search Console 左侧菜单点击 **Sitemaps**
2. 输入：`sitemap.xml`
3. 点击 **提交**
4. 看到"已提交"状态就 OK 了

---

## 9. 上线验证清单

### □ 部署相关

- [ ] Cloudflare 账号注册完成
- [ ] 域名已添加到 Cloudflare（Status: Active）
- [ ] Spaceship 的 Nameservers 已修改
- [ ] Cloudflare Pages 部署成功
- [ ] 自定义域名绑定成功（https://hourlysalary.org 可访问）
- [ ] HTTPS 正常工作（浏览器显示小锁🔒）

### □ 代码相关

- [ ] GA4 测量 ID 已替换
- [ ] GA4 注释已取消
- [ ] CNAME 文件内容为 `hourlysalary.org`
- [ ] `robots.txt` 可访问：https://hourlysalary.org/robots.txt
- [ ] `sitemap.xml` 可访问：https://hourlysalary.org/sitemap.xml

### □ 功能验证

- [ ] 实时计数器正常
- [ ] 货币切换正常
- [ ] 三个 Tab 切换正常
- [ ] 深色模式正常
- [ ] 移动端显示正常
- [ ] PWA 可添加到主屏幕

### □ SEO

- [ ] Google Search Console 域名验证通过
- [ ] Sitemap 已提交
- [ ] 检查 https://pagespeed.web.dev/ 性能得分

---

## 常见问题

### Q: Nameserver 改完后多久生效？
A: 通常 5-30 分钟，最长 48 小时。期间网站可能间歇性可访问，这是正常的。

### Q: 部署后网站打不开？
A: 最常见原因是 Nameserver 还没生效。可以尝试：
1. 打开命令行运行 `nslookup hourlysalary.org`
2. 如果返回的是 Cloudflare 的 IP 而不是 Spaceship 的，说明生效了
3. 如果显示 `server failed`，说明还在生效中

### Q: 修改了代码怎么更新？
A: 回到 Cloudflare Pages → 你的项目 → **Upload assets** → 重新上传修改过的文件 → 点击 **Deploy**

### Q: 免费版 Cloudflare 够用吗？
A: 够。免费版包含 CDN、SSL、DDoS 防护、Pages 托管。对于这个工具站，免费版完全足够。

### Q: 需要在中国大陆能访问吗？
A: Cloudflare 在中国大陆的访问速度可能较慢。如果你的主要受众在中国，需要考虑其他方案。但 hourlysalary.org 的目标应该是全球用户（英文工具站），所以 Cloudflare 是很好的选择。

---

> 有任何问题随时问我，我帮你一步步操作。
