/* 给展开后的 style.css 插入分区注释（只加注释，不改规则）。
   运行：node tools/annotate-css.js */
const fs = require("fs");

let css = fs.readFileSync("style.css", "utf8");

const markers = [
  [":root {", "/* ---- 1. 主题变量：颜色、阴影、页面最大宽度 ---- */"],
  [".view {", "/* ---- 2. 视图切换：单页切换的显示/隐藏与入场动画 ---- */"],
  [".hero {", "/* ---- 3. 首页 Hero 主视觉 ---- */"],
  [".section {", "/* ---- 4. 通用区块与标题 ---- */"],
  [".project-grid {", "/* ---- 5. 项目卡片：封面、标签、底部 ---- */"],
  [".honor-list {", "/* ---- 6. 荣誉列表 ---- */"],
  [".resume-layout {", "/* ---- 7. 简历区 ---- */"],
  [".page-intro {", "/* ---- 8. 独立页面：项目集 / 荣誉 / 简历 / 关于 ---- */"],
  [".modal-backdrop {", "/* ---- 9. 项目预览浮层（精简、不滚动） ---- */"],
  ["body.dark {", "/* ---- 10. 暗色模式 ---- */"],
  ["@media(max-width:980px) {", "/* ---- 11. 响应式：平板 / 手机 ---- */"],
];

for (const [selector, note] of markers) {
  const idx = css.indexOf(selector);
  if (idx < 0) {
    console.log("未找到:", selector);
    continue;
  }
  css = css.slice(0, idx) + note + "\n" + css.slice(idx);
}

fs.writeFileSync("style.css", css, "utf8");

const braces = (s) => (s.match(/\{/g) || []).length;
console.log("注释插入完成，规则块仍为:", braces(css));