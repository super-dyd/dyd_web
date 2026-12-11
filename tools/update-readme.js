/* 同步 README 中的目录说明到拆分后的结构。
   运行：node tools/update-readme.js */
const fs = require("fs");
const file = "README.md";
let s = fs.readFileSync(file, "utf8");

const replacements = [
  [
    "- 三个文件放同一目录，双击 `index.html` 用浏览器打开即可查看",
    "- 样式放在 `css/`、脚本放在 `js/`，双击 `index.html` 用浏览器打开即可查看",
  ],
  [
    "| `style.css` | 全站共享样式（导航、列表、预览浮层） |\n| `detail.css` | 项目独立详情页的共享样式 |\n| `script.js` | 全局数据（`PORTFOLIO_DATA`）与交互逻辑 |",
    "| `css/` | 按区域拆分的样式：`main.css` 为总入口，另含 `base/nav/home/pages/modal/dark/responsive/detail.css` |\n| `js/` | 按职责拆分的脚本：`data.js`（数据）/ `core.js`（SVG + 工具）/ `render.js`（渲染）/ `app.js`（交互） |",
  ],
  [
    "> `index.html` 通过 `<link rel=\"stylesheet\" href=\"style.css\">` 引入样式，通过 `<script src=\"script.js\"></script>` 引入脚本，三者必须放在同一目录。",
    "> `index.html` 通过 `<link rel=\"stylesheet\" href=\"css/main.css\">` 引入样式；脚本按 `js/data.js → core.js → render.js → app.js` 顺序加载，顺序不能乱。",
  ],
  [
    "站点内容集中在 **`script.js`** 顶部的",
    "站点内容集中在 **`js/data.js`** 顶部的",
  ],
  ["| 样式（颜色、布局等） | 改 `style.css` |", "| 样式（颜色、布局等） | 改 `css/` 下对应区域的文件 |"],
  ["| 项目 / 荣誉 / 简历 / 联系方式数据 | 改 `script.js` 中的 `PORTFOLIO_DATA` |", "| 项目 / 荣誉 / 简历 / 联系方式数据 | 改 `js/data.js` 中的 `PORTFOLIO_DATA` |"],
  ["改 `script.js` 中的 `PROJECT_LINKS`", "改 `js/data.js` 中的 `PROJECT_LINKS`"],
  ["在 `script.js` 的 `PORTFOLIO_DATA.projects`", "在 `js/data.js` 的 `PORTFOLIO_DATA.projects`"],
  ["在 `script.js` 的 `PROJECT_LINKS`", "在 `js/data.js` 的 `PROJECT_LINKS`"],
  ["（三个文件在同一目录）", "（`css/` 与 `js/` 也在同一目录下）"],
  ["只需上传 `index.html`、`style.css`、`script.js`", "只需上传 `index.html`、`css/`、`js/`"],
];

let changed = 0;
for (const [from, to] of replacements) {
  if (s.includes(from)) {
    s = s.replace(from, to);
    changed++;
  } else {
    console.log("未找到:", from.slice(0, 40));
  }
}

// 文件说明表补一行备份目录
if (!s.includes("`_legacy/`")) {
  s = s.replace(
    "| `tools/` | 生成项目封面的一次性小工具（`node tools/gen-covers.js`） |",
    "| `tools/` | 一次性小工具：拆分 / 格式化 / 校验脚本 |\n| `_legacy/` | 拆分前的旧文件备份，确认无误后可删除 |"
  );
}

fs.writeFileSync(file, s, "utf8");
console.log("README 已更新，替换", changed, "处");