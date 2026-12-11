# 杜易达 · 个人作品集网站（web_dyd）

这是一个**纯静态**的个人作品集网站。主站由 **HTML / CSS / JavaScript** 组成，在同一页面内切换视图；每个项目另有独立的静态详情页（放在 `projects/<项目id>/index.html`），可单独分享、可被搜索引擎收录。

顶部导航切换区域时**不跳页、不刷新**，而是同一页面内的视图切换（`.view` 切换 + 过渡动画），保持顺滑体验；只有点项目预览浮层里的“查看完整案例”才会跳转到独立详情页。

- 无框架、无后端、无构建工具
- 样式放在 `css/`、脚本放在 `js/`，双击 `index.html` 用浏览器打开即可查看
- 也可部署到任意静态托管平台

---

## 文件说明

| 文件 | 说明 |
| --- | --- |
| `index.html` | 页面结构（HTML） |
| `css/` | 按区域拆分的样式：`main.css` 为总入口，另含 `base/nav/home/pages/modal/dark/responsive/detail.css` |
| `js/` | 按职责拆分的脚本：`data.js`（数据）/ `core.js`（SVG + 工具）/ `render.js`（渲染）/ `app.js`（交互） |
| `projects/` | **一项目一文件夹**：封面、截图、独立详情页 `index.html` 都在这里 |
| `tools/` | 一次性小工具：拆分 / 格式化 / 校验脚本 |
| `_legacy/` | 拆分前的旧文件备份，确认无误后可删除 |
| `duyida-portfolio-v5-smooth.html` | 拆分前的原始单文件备份，可自行删除 |
| `README.md` | 本说明文档 |
| `.gitignore` | Git 忽略配置 |

> `index.html` 通过 `<link rel="stylesheet" href="css/main.css">` 引入样式；脚本按 `js/data.js → core.js → render.js → app.js` 顺序加载，顺序不能乱。

---

## 页面区域（单页切换，不刷新）

通过顶部导航在以下区域之间切换，均有平滑过渡动画：

| 区域 | 内容 |
| --- | --- |
| 首页 | Hero 介绍、精选项目、竞赛荣誉摘要、简历速览 |
| 项目集 | 全部项目卡片，支持分类筛选与关键词搜索 |
| 竞赛与荣誉 | 按年份分组的荣誉列表 |
| 简历 | 多版本切换预览、PDF 下载 |
| 关于我 | 个人简介、技术方向、联系方式 |

---

## 交互与按键

- **顶部导航按钮**：切换区域（无刷新，带 `pageIn` 过渡动画）
- **右上角 ☼ 按钮**：切换深色 / 浅色模式
- **移动端 ☰ 按钮**：展开 / 收起导航菜单
- **首页按钮**（了解更多 / 关于我 / 查看全部项目 / 更多荣誉 / 完整简历 / 查看简历）：切换到对应区域
- **项目卡片（整卡可点击）**：弹出项目详情浮层（封面图 + 完整介绍 + 标签），浮层底部是**跳转按钮作为出口**（在线体验 / 查看源码等，像 4399“开始游戏”）；未填真实链接时点击会提示“待补充”
- **荣誉「详情 →」**：弹出荣誉详情浮层
- **简历版本条目**：切换预览图、简介与 PDF 路径
- **下载简历 / 下载 PDF 简历**：下载对应 PDF（未配置 PDF 时给出提示，不会报错）

---

## 内容维护

站点内容集中在 **`js/data.js`** 顶部的 `PORTFOLIO_DATA` 对象里，修改后刷新页面即可生效：

```javascript
const PORTFOLIO_DATA = {
  projects: [ /* 项目：标题、摘要、分类、年份、标签、图片、详情 */ ],
  honors:   [ /* 荣誉：奖项、角色、时间、级别、证书图片 */ ],
  resumes:  [ /* 简历版本：标签、简介、预览图、PDF 路径 */ ],
  contact:  [ /* 联系方式：Email、GitHub、个人主页 */ ]
};
```

| 想修改的内容 | 操作 |
| --- | --- |
| 页面结构 / 文案骨架 | 改 `index.html` |
| 样式（颜色、布局等） | 改 `css/` 下对应区域的文件 |
| 项目 / 荣誉 / 简历 / 联系方式数据 | 改 `js/data.js` 中的 `PORTFOLIO_DATA` |
| 项目详情浮层里的跳转按钮（出口） | 改 `js/data.js` 中的 `PROJECT_LINKS`，把 `url` 填成真实地址（如在线演示、源码仓库） |
| 项目封面图片 | 放进该项目自己的文件夹 `projects/<项目id>/`（如 `projects/qingqiao/cover.svg`），并在 `image` 字段填相对路径 |
| 项目详情页 | 直接编辑 `projects/<项目id>/index.html`（静态 HTML，可分享、可被搜索） |
| 项目截图 | 图片放进 `projects/<项目id>/screenshots/`，在详情页里用 `<img src="screenshots/1.png">` 引用 |
| 证书图片 | 放到 `assets/`，在荣誉条目的 `image` 字段填路径 |
| 简历 PDF | 在同目录新建 `files/` 目录，放入 PDF，并在 `resumes` 对应版本 `pdf` 字段填路径（如 `files/resume-2026-12.pdf`） |

> 当前联系方式为占位数据（`your.email@example.com` 等），发布前请在 `PORTFOLIO_DATA.contact` 中替换为真实信息。

---

## 新增一个项目（复制文件夹 + 一行数据）

1. **建文件夹**：复制 `projects/qingqiao/` 为 `projects/新id/`，替换里面的 `cover.svg`，截图放进 `screenshots/`。
2. **写详情页**：编辑 `projects/新id/index.html`，改标题、简介、技术栈与内容（静态页面，可直接双击预览）。
3. **加一行数据**：在 `js/data.js` 的 `PORTFOLIO_DATA.projects` 复制一行，改 `id`、`title`、`summary`、`category`、`year`、`meta`、`tags`，并把 `image` 填成 `projects/新id/cover.jpg`。
4. **加出口按钮**：在 `js/data.js` 的 `PROJECT_LINKS` 里加同名 `id` 的按钮（可留空，点击会提示待补充）。
5. **刷新页面**：卡片自动出现，点开预览浮层，再点“查看完整案例”进入独立详情页。

> 所有路径都相对 `index.html`，**双击 index.html 直接打开也能显示**；详情页同样可双击打开，不需要起服务器。

---

## 本地预览

**方式一：直接双击** `index.html`，用浏览器打开即可（`css/` 与 `js/` 也在同一目录下）。

**方式二：本地服务器**（更贴近线上环境）：

```bash
python -m http.server 8000
```

然后访问 <http://localhost:8000/index.html>。

---

## 部署

静态站点可部署到任意静态托管平台：

- GitHub Pages
- Netlify / Vercel
- 自有服务器（Nginx 托管静态目录）

只需上传 `index.html`、`css/`、`js/`（连同用到的 `assets/`、`files/` 等资源目录，如已添加）即可。