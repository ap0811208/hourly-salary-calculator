# Hourly Salary Calculator — 上线备忘清单

> 基于 `index.html`，当前状态：**域名已购买（hourlysalary.org @ Spaceship）**，**代码已准备就绪**

---

## □ 第一步：Cloudflare 账号 & DNS 托管

- [ ] 注册 Cloudflare 账号（https://dash.cloudflare.com/sign-up）
- [ ] 在 Cloudflare **添加站点**（Add site），输入 `hourlysalary.org`
- [ ] 选择 **Free** 方案
- [ ] 从 Cloudflare 获取 Nameserver 地址（如 `dana.ns.cloudflare.com`）
- [ ] 回到 **Spaceship** → 域名管理 → 修改 Nameservers 为 Cloudflare 的
- [ ] 回到 Cloudflare 点击 **Check nameservers**，等待状态变为 **Active**

> 📖 详细步骤见 [cloudflare-deploy-guide.md](cloudflare-deploy-guide.md)

---

## □ 第二步：Cloudflare Pages 部署代码

- [ ] 进入 Cloudflare → **Workers & Pages** → **Pages**
- [ ] 点击 **Create application** → **Upload assets**
- [ ] 上传以下文件：
  - `index.html`
  - `og-image.svg`
  - `manifest.json`
  - `sw.js`
  - `icon-192.svg`
  - `icon-512.svg`
  - `sitemap.xml`
  - `robots.txt`
- [ ] 确认临时域名（`xxx.pages.dev`）可以正常访问
- [ ] 绑定自定义域名 `hourlysalary.org`
- [ ] 验证 https://hourlysalary.org 可以访问

---

## □ 第三步：SSL / HTTPS

- [ ] Cloudflare SSL/TLS 设置为 **Full (strict)**
- [ ] 开启 **Always Use HTTPS**
- [ ] 开启 **Automatic HTTPS Rewrites**

---

## □ 第四步：Google Analytics

- [ ] 在 https://analytics.google.com/ 创建 GA4 账号
- [ ] 创建 Web 数据流，获取测量 ID（`G-XXXXXXXXXX`）
- [ ] 修改 `index.html`：
  - 删除 GA4 代码的 `<!--` 和 `-->` 注释
  - 将 `G-XXXXXXXXXX` 替换为真实 ID
- [ ] 重新上传部署
- [ ] 验证 Analytics 实时数据是否在接收

---

## □ 第五步：Google Search Console

- [ ] 在 https://search.google.com/search-console/ 添加域名 `hourlysalary.org`
- [ ] 获取 TXT 验证记录
- [ ] 在 Cloudflare DNS 添加 TXT 记录验证
- [ ] 提交 `sitemap.xml`
- [ ] 确认 `robots.txt` 可访问

---

## □ 第六步：功能验证

- [ ] 实时计数器启动/暂停/重置正常
- [ ] 货币切换（USD/CNY/GBP/EUR/AUD/CAD/SGD）正常
- [ ] 三个 Tab 切换正常
- [ ] Mini Tracker 在后台 Tab 时显示
- [ ] 深色模式切换 + localStorage 持久化
- [ ] 所有 FAQ 展开/折叠正常
- [ ] 政策板块（隐私/条款等）展开/折叠正常
- [ ] 回到顶部按钮正常
- [ ] 分享弹窗（X/Twitter + 复制链接）正常
- [ ] PDF 导出正常
- [ ] 音效开关正常
- [ ] 键盘快捷键（空格键 启动/暂停）正常
- [ ] 移动端响应式布局正常
- [ ] PWA：添加到主屏幕后打开正常
- [ ] 离线访问正常（SW 缓存）

---

## □ 第七步：上线后续

- [ ] 检查 https://pagespeed.web.dev/ 性能得分
- [ ] **第 1 个月**：搭建 3-5 个工具站形成矩阵
- [ ] **持续**：建设外链（写博客、交换链接）
- [ ] **每周**：检查 Search Console 数据
- [ ] **每月**：更新内容（加 FAQ、更新薪资数据）
