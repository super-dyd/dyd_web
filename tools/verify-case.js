/* 校验 Case Study 详情页结构：动效元素、目录锚点、上下篇链接、资源引用。
   运行：node tools/verify-case.js */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const projects = ["qingqiao", "xinghuan", "microgrid", "virtual-lab", "edge-ai"];

let ok = true;
const fail = (m) => { ok = false; console.log("  ✘ " + m); };

for (const p of projects) {
  const file = path.join(root, "projects", p, "index.html");
  const html = fs.readFileSync(file, "utf8");
  console.log("=== " + p + " ===");

  // 1. 资源引用
  const need = [
    '../../css/main.css', '../../css/detail.css', '../../css/reveal.css',
    '../../js/reveal.js', '../../js/toc.js'
  ];
  for (const r of need) if (!html.includes(r)) fail("缺少引用 " + r);

  // 2. 无 JS 兜底标记（html.js）
  if (!html.includes('documentElement.classList.add("js")')) fail("缺少 html.js 兜底标记");

  // 3. 动效元素
  const revealCount = (html.match(/class="[^"]*reveal/g) || []).length;
  const groupCount = (html.match(/reveal-group/g) || []).length;
  console.log("  reveal 元素: " + revealCount + "，reveal-group: " + groupCount);
  if (revealCount === 0) fail("没有任何 .reveal 元素");

  // 4. 目录锚点（.case-section 带 id，供 TOC 扫描）
  const secIds = [...html.matchAll(/<section class="case-section" id="([^"]+)"/g)].map(m => m[1]);
  const tocTitles = [...html.matchAll(/<h2[^>]*data-toc="([^"]+)"/g)].map(m => m[1]);
  console.log("  章节锚点: " + secIds.length + " 个，目录标题: " + tocTitles.length + " 个");
  if (secIds.length < 2) fail("目录锚点不足 2 个（TOC 将不显示）");
  if (tocTitles.length < secIds.length) fail("存在缺少 data-toc 的章节标题");

  // 5. 上下篇链接指向存在的文件
  const links = [...html.matchAll(/href="\.\.\/([a-z-]+)\/index\.html"/g)].map(m => m[1]);
  for (const t of links) {
    const target = path.join(root, "projects", t, "index.html");
    if (!fs.existsSync(target)) fail("上下篇链接目标不存在: " + t);
  }
  console.log("  上下篇链接: " + (links.join(", ") || "（无）"));
}

// 6. detail.css 关键类覆盖
const css = fs.readFileSync(path.join(root, "css", "detail.css"), "utf8");
const classes = ["case-hero", "case-slogan", "case-meta", "case-cover", "case-layout",
  "case-section", "case-lead", "pain-grid", "pain-card", "flow", "flow-step",
  "arch", "arch-layer", "arch-item", "split", "split-col", "split-mid",
  "choice-grid", "choice-card", "challenge", "stats", "stat", "reflect",
  "case-nav", "toc", "detail-back", "case-back", "case-prev", "case-next"];
console.log("=== detail.css 类覆盖 ===");
for (const c of classes) {
  if (!css.includes("." + c)) fail("detail.css 缺少 ." + c);
}
console.log(classes.length + " 个关键类检查完成");

console.log(ok ? "\n✔ 结构校验通过" : "\n✘ 存在遗漏");
process.exit(ok ? 0 : 1);
