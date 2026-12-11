/* 把左上角品牌符号替换为头像框（images/logo.png）。
   图片加载失败时自动回退显示原来的箭头。运行：node tools/update-brand-logo.js */
const fs = require("fs");

const pages = [
  "index.html",
  ...["qingqiao", "xinghuan", "microgrid", "virtual-lab", "edge-ai"].map((d) => `projects/${d}/index.html`),
];

const oldTag = '<span class="brand-mark">↗</span>';

for (const f of pages) {
  let s = fs.readFileSync(f, "utf8");
  if (!s.includes(oldTag)) {
    console.log("未找到 brand-mark:", f);
    continue;
  }
  const src = f === "index.html" ? "images/logo.png" : "../../images/logo.png";
  const newTag = `<span class="brand-mark"><img src="${src}" alt="杜易达" onerror="this.remove()"><span class="brand-fallback">↗</span></span>`;
  s = s.replace(oldTag, newTag);
  fs.writeFileSync(f, s, "utf8");
  console.log("已更新", f);
}