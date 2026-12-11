/* 给大英赛与三个华为认证增加“证明”入口
   运行：node tools/add-honor-proof.js */
const fs = require("fs");

// 1) 数据：给 h04 / h05 / h09 / h10 加 proof 字段（先留空）
let d = fs.readFileSync("js/data.js", "utf8");
for (const id of ["h04", "h05", "h09", "h10"]) {
  const i = d.indexOf('"id": "' + id + '"');
  if (i < 0) { console.log("未找到", id); continue; }
  const j = d.indexOf('"image": ""', i);
  if (j < 0) { console.log("未找到 image", id); continue; }
  if (d.slice(i, j).includes('"proof"')) { console.log("已有 proof", id); continue; }
  d = d.slice(0, j) + '"proof": "",\n      ' + d.slice(j);
}
fs.writeFileSync("js/data.js", d, "utf8");

// 2) 列表行：右侧操作区放「证明」+「详情」
let r = fs.readFileSync("js/render.js", "utf8");
const start = r.indexOf("function honorRow(h) {");
const end = r.indexOf("\n}", start) + 2;
if (start < 0 || end <= 2) throw new Error("未找到 honorRow");

const fn = `function honorRow(h) {
  const badge = /第一名|最速/.test(h.result) ? "gold" : /第三名/.test(h.result) ? "silver" : /优秀|三等|优胜/.test(h.result) ? "bronze" : /认证|培训|通过/.test(h.result) ? "cert" : "muted";
  const national = h.level === "国家级" && !/未获奖/.test(h.result) ? " is-national" : "";
  const proofHref = h.proof ? 'href="' + esc(h.proof) + '" target="_blank" rel="noopener"' : 'href="#" data-link-empty data-label="证明"';
  const proof = h.proof !== undefined ? '<a class="honor-proof" ' + proofHref + '>证明 ↗</a>' : "";
  return \`<div class="honor-row\${national}"><span class="honor-icon">\${honorIcon(h.type)}</span><div class="honor-main"><h3>\${esc(h.title)}<span class="honor-badge \${badge}">\${esc(h.result)}</span></h3><p>\${esc(h.level)} · \${esc(h.roleType)} · \${esc(h.type)}</p></div><time class="honor-date">\${esc(h.date)}</time><div class="honor-actions">\${proof}<button class="detail" data-honor="\${esc(h.id)}">详情 →</button></div></div>\`;
}`;

r = r.slice(0, start) + fn + r.slice(end);
fs.writeFileSync("js/render.js", r, "utf8");

// 3) 样式：列宽 + 证明链接
let c = fs.readFileSync("css/honor.css", "utf8");
c = c.replace("grid-template-columns: 34px 1fr auto 72px", "grid-template-columns: 34px 1fr auto 132px");

if (!c.includes(".honor-actions")) {
  c += `
.honor-actions {
  display:flex;
  align-items:center;
  gap:10px;
  justify-self:end
}
.honor-proof {
  font-size:11px;
  font-weight:600;
  color:#9a7b3f;
  white-space:nowrap;
  transition:color .2s ease
}
.honor-proof:hover {
  color:#7a5f2c;
  text-decoration:underline;
  text-underline-offset:3px
}
body.dark .honor-proof { color:#c9a96a }
body.dark .honor-proof:hover { color:#e0bf74 }
`;
}

// 移动端操作区整体归位
c = c.replace(
  "@media (max-width: 700px) {\n  .honor-row {",
  "@media (max-width: 700px) {\n  .honor-actions { grid-area: action; justify-self: end }\n  .honor-row {"
);

fs.writeFileSync("css/honor.css", c, "utf8");
console.log("证明入口已加：大英赛 + 3 个华为认证");