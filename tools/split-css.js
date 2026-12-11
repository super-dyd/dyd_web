/* 把展开后的 style.css 按区域拆到 css/ 目录。
   按顶层规则块归类，保持每个文件内规则的原相对顺序。
   运行：node tools/split-css.js */
const fs = require("fs");

const src = fs.readFileSync("style.css", "utf8");
fs.mkdirSync("css", { recursive: true });

// 去掉文件头注释
let s = src.slice(src.indexOf("*/") + 2);

// 切出所有顶层规则块（含 @import 行、@media 整块）
let blocks = [];
let buf = "";
let depth = 0;
let paren = 0;
let inStr = null;
let inComment = false;
let i = 0;

while (i < s.length) {
  const ch = s[i];
  const nx = s[i + 1];

  if (inComment) {
    buf += ch;
    if (ch === "*" && nx === "/") { buf += "/"; i += 2; inComment = false; continue; }
    i++;
    continue;
  }
  if (inStr) {
    buf += ch;
    if (ch === inStr && s[i - 1] !== "\\") inStr = null;
    i++;
    continue;
  }
  if (ch === "/" && nx === "*") { inComment = true; buf += ch; i++; continue; }
  if (ch === "'" || ch === '"') { inStr = ch; buf += ch; i++; continue; }
  if (ch === "(") { paren++; buf += ch; i++; continue; }
  if (ch === ")") { paren--; buf += ch; i++; continue; }
  if (ch === "{") { depth++; buf += ch; i++; continue; }
  if (ch === "}") {
    depth--;
    buf += ch;
    i++;
    if (depth === 0) { blocks.push(buf.trim()); buf = ""; }
    continue;
  }
  if (ch === ";" && depth === 0 && paren === 0) {
    buf += ch;
    i++;
    blocks.push(buf.trim());
    buf = "";
    continue;
  }
  buf += ch;
  i++;
}

const clean = (b) => b.replace(/\/\*[\s\S]*?\*\//g, "").trim();
const selector = (b) => {
  const c = clean(b);
  if (c.startsWith("@import")) return "@import";
  return c.slice(0, c.indexOf("{")).trim();
};

function target(sel) {
  if (sel.startsWith("@media")) return "responsive";
  if (sel.startsWith("body.dark")) return "dark";
  if (sel.startsWith("@keyframes")) return sel.includes("pageIn") ? "base" : "modal";
  if (sel.startsWith("@import")) return "base";
  if (/^#modalTitle/.test(sel)) return "modal";
  if (/^(\.modal|\.toast|\.project-preview|\.preview-media|\.preview-info|\.preview-title|\.preview-summary|\.modal-meta|\.modal-actions|\.modal-sub|\.modal-hero|\.modal-section|\.modal-gallery)/.test(sel)) return "modal";
  if (/^(\.page-intro|\.toolbar|\.filters|\.filter-btn|\.search|\.empty|\.honor-page-list|\.year-label|\.honor-detail|\.about-|\.skill-cloud|\.contact-line|\.detail\b|footer)/.test(sel)) return "pages";
  if (/^(\.hero|\.eyebrow|\.section|\.more|\.project-|\.tag|\.lower-grid|\.surface|\.honor-|\.trophy|\.resume-|\.latest|\.secondary-btn)/.test(sel)) return "home";
  if (/^(header|\.nav|\.brand|\.nav-links|\.nav-actions|\.download|\.primary-btn|\.theme-toggle|\.menu-toggle)/.test(sel)) return "nav";
  return "base";
}

const groups = { base: [], nav: [], home: [], pages: [], modal: [], dark: [], responsive: [] };
for (const b of blocks) {
  if (!b) continue;
  groups[target(selector(b))].push(b);
}

const heads = {
  base: "/* ==========================================================\n   base.css — 主题变量与基础样式\n   ========================================================== */\n\n",
  nav: "/* ==========================================================\n   nav.css — 顶部导航、品牌、主题切换、手机菜单\n   ========================================================== */\n\n",
  home: "/* ==========================================================\n   home.css — 首页：Hero、区块、项目卡片、荣誉、简历\n   ========================================================== */\n\n",
  pages: "/* ==========================================================\n   pages.css — 独立页面：项目集、荣誉、简历、关于、页脚\n   ========================================================== */\n\n",
  modal: "/* ==========================================================\n   modal.css — 项目预览浮层、提示条\n   ========================================================== */\n\n",
  dark: "/* ==========================================================\n   dark.css — 暗色模式\n   ========================================================== */\n\n",
  responsive: "/* ==========================================================\n   responsive.css — 响应式断点与交互增强\n   ========================================================== */\n\n",
};

for (const [k, arr] of Object.entries(groups)) {
  fs.writeFileSync(`css/${k}.css`, heads[k] + arr.join("\n\n") + "\n", "utf8");
}

fs.writeFileSync(
  "css/main.css",
  "/* ==========================================================\n   样式总入口：按区域拆分，按下面顺序加载\n   base → nav → home → pages → modal → dark → responsive\n   ========================================================== */\n\n" +
  '@import url("base.css");\n' +
  '@import url("nav.css");\n' +
  '@import url("home.css");\n' +
  '@import url("pages.css");\n' +
  '@import url("modal.css");\n' +
  '@import url("dark.css");\n' +
  '@import url("responsive.css");\n',
  "utf8"
);

const total = Object.values(groups).reduce((n, a) => n + a.length, 0);
console.log("原顶层块:", blocks.length, "拆分后总和:", total, total === blocks.length ? "✔" : "✘");
Object.entries(groups).forEach(([k, a]) => console.log(`  css/${k}.css: ${a.length} 块`));