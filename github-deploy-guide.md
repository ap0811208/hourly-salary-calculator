# GitHub Pages 部署 + 自定义域名 完整流程

> 基于 `gemini-code-v10.html` + 配套文件

---

## 第 1 步：准备工作

先在本地确认所有文件就绪：

```
d:\claud_code\web\ai搭网站\
├── gemini-code-v10.html   ← 主页面
├── og-image.svg           ← 社交预览图
├── manifest.json          ← PWA 配置
├── sw.js                  ← Service Worker
├── icon-192.svg           ← PWA 图标
├── icon-512.svg           ← PWA 图标
├── sitemap.xml            ← 站点地图
├── robots.txt             ← 爬虫规则
└── go-live-checklist.md   ← 上线清单（自己看的，不用上传）
```

- [ ] 将 `gemini-code-v10.html` **重命名为 `index.html`**（GitHub Pages 默认入口）
- [ ] 打开 `index.html`，搜索 `YOUR-DOMAIN.com`，全部替换为你的域名（如 `hourlysalarycalculator.com`）
- [ ] 同样替换 `sitemap.xml`、`robots.txt`、`og-image.svg` 中的 `YOUR-DOMAIN.com`

---

## 第 2 步：购买域名

推荐域名注册商：

| 注册商 | 价格 | 特点 |
|--------|------|------|
| **Cloudflare** | 成本价（~$8-10/年） | 自带 DNS + CDN，推荐首选 |
| Namecheap | ~$9-12/年 | 稳定，WHOIS 隐私保护免费 |
| GoDaddy | ~$12-15/年 | 贵但客服方便 |
| Porkbun | ~$8-10/年 | 性价比高 |

> **建议**：在 **Cloudflare** 买域名，DNS 管理也在 Cloudflare 做，一套搞定。

购买时搜索你要的域名（如 `hourlysalarycalculator.com`），加入购物车结算。

---

## 第 3 步：创建 GitHub 仓库 & 上传文件

### 3.1 创建仓库

1. 打开 [GitHub](https://github.com) 并登录
2. 点击右上角 **+** → **New repository**
3. 仓库名：`hourly-salary-calculator`（或任意名称）
4. 选择 **Public**（Public 仓库的 GitHub Pages 免费）
5. 不要勾选任何初始化选项（README、.gitignore、license）
6. 点击 **Create repository**

### 3.2 上传文件

用 Git 上传（推荐），在本地项目目录打开终端：

```bash
# 进入项目目录
cd "d:\claud_code\web\ai搭网站"

# 初始化 git
git init

# 添加所有文件到暂存区（排除 checklist，本地用）
git add index.html og-image.svg manifest.json sw.js icon-192.svg icon-512.svg sitemap.xml robots.txt

# 提交
git commit -m "Initial commit: Hourly Salary Calculator v10"

# 添加远程仓库
git remote add origin https://github.com/你的用户名/hourly-salary-calculator.git

# 推送到 GitHub
git push -u origin main
```

> 如果默认分支是 `master`，把上面命令中的 `main` 换成 `master`。

也可以直接在 GitHub 网页界面上传：
- 仓库页面 → **Add file** → **Upload files**
- 拖拽所有文件上传
- 填写 commit 信息 → **Commit changes**

---

## 第 4 步：启用 GitHub Pages

1. 进入仓库 → **Settings**（设置）
2. 左侧导航找到 **Pages**
3. **Source** → 选择 **Deploy from a branch**
4. **Branch** → 选择 `main`（或 `master`） + 文件夹 `/ (root)`
5. 点击 **Save**

等待 1-2 分钟，页面顶部会出现绿色提示：
```
Your site is live at https://你的用户名.github.io/hourly-salary-calculator/
```

> 此时网站已经可以通过 `github.io` 地址访问了。

---

## 第 5 步：配置自定义域名

### 5.1 GitHub 端设置

1. 仓库 → **Settings** → **Pages**
2. 在 **Custom domain** 输入你的域名：`hourlysalarycalculator.com`
3. 点击 **Save**
4. 勾选 **Enforce HTTPS**（等 DNS 生效后勾选）

GitHub 会在仓库根目录自动创建一个 `CNAME` 文件（内容是你的域名）。

### 5.2 DNS 配置（在域名注册商后台操作）

去你的域名注册商（Cloudflare / Namecheap / GoDaddy）的 DNS 管理页面，添加以下记录：

**方式 A：使用 A 记录（推荐）**

| 类型 | 名称（主机记录） | 值 |
|------|-----------------|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

**方式 B：使用 CNAME 记录（如果 A 记录不支持）**

| 类型 | 名称（主机记录） | 值 |
|------|-----------------|---|
| CNAME | `@` | `你的用户名.github.io` |

> 注意：有些注册商（如 Cloudflare）的 CNAME 解析在根域名不标准，建议用 A 记录。

### 5.3 如果用了 Cloudflare

如果你用 Cloudflare 管理 DNS，还需要：

1. **关闭 Cloudflare 代理（橙色云 → 灰色云）**，或者在 SSL/TLS 设置中选 **Full (strict)**
2. 因为 GitHub Pages 自己提供 HTTPS，Cloudflare 的代理可能会冲突

---

## 第 6 步：验证部署

```bash
# 检查 DNS 是否生效（可能需要几分钟到几小时）
ping 你的域名
nslookup 你的域名

# 浏览器访问
# https://你的域名/

# 验证 HTTPS 是否正常（GitHub Pages 自动签发 Let's Encrypt 证书）
# https://你的域名/robots.txt
# https://你的域名/sitemap.xml
# https://你的域名/og-image.svg
```

- [ ] 所有页面能正常打开
- [ ] HTTPS 显示安全锁 🔒
- [ ] robots.txt 和 sitemap.xml 可访问
- [ ] 社交预览图可访问

---

## 第 7 步：后续维护

```bash
# 修改文件后重新部署
git add .
git commit -m "更新内容"
git push

# GitHub Pages 会自动重新部署，等待 1-2 分钟生效
```

| 操作 | 命令 |
|------|------|
| 查看当前状态 | `git status` |
| 添加所有修改 | `git add .` |
| 提交 | `git commit -m "描述修改内容"` |
| 推送 | `git push` |

---

## 费用汇总

| 项目 | 费用 |
|------|------|
| GitHub 账号 | 免费 |
| GitHub Pages 托管 | 免费（Public 仓库） |
| 自定义域名 | ~$8-12/年 |
| HTTPS 证书 | 免费（Let's Encrypt / GitHub 自动提供） |
| **总计** | **~$8-12/年** |

比 Hostinger Horizons（~$101/月）便宜得多。缺点是：纯静态托管，没有 AI 建站助手的面板。
