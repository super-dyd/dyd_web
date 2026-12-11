/* 荣誉页视觉升级：类型图标 + 国家级金线高亮 + 去 AI 感的细线列表
   运行：node tools/upgrade-honor-ui.js */
const fs = require("fs");

// ---------- 1. 渲染：类型图标 + 国家级标记 ----------
let r = fs.readFileSync("js/render.js", "utf8");
const start = r.indexOf("function honorRow(h) {");
const end = r.indexOf("\n}", start) + 2;
if (start < 0 || end <= 2) throw new Error("未找到 honorRow");

const fn = `// 按类型返回线性图标（无外部依赖）
function honorIcon(type) {
  const icons = {
    "体育表演": '<circle cx="12" cy="14" r="5"/><path d="M8 9 6 3m10 6 2-6M9 3h6"/>',
    "证书": '<rect x="5" y="3" width="14" height="16" rx="2"/><path d="M8 8h8M8 12h5"/><circle cx="15" cy="16" r="2"/>',
    "学科竞赛": '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5A2.5 2.5 0 0 1 20 21.5V5.5Z"/>',
    "专业竞赛": '<path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3m10-4h3v1a3 3 0 0 1-3 3"/><path d="M10 14h4m-2 0v3m-3 3h6"/>',
    "荣誉": '<path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.2l5.9-.9L12 3Z"/>'
  };
  return \`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\${icons[type] || icons["荣誉"]}</svg>\`;
}

function honorRow(h) {
  const badge = /第一名|最速/.test(h.result) ? "gold" : /第三名/.test(h.result) ? "silver" : /优秀|三等/.test(h.result) ? "bronze" : /认证|培训|通过/.test(h.result) ? "cert" : "muted";
  const national = h.level === "国家级" ? " is-national" : "";
  return \`<div class="honor-row\${national}"><span class="honor-icon">\${honorIcon(h.type)}</span><div class="honor-main"><h3>\${esc(h.title)}<span class="honor-badge \${badge}">\${esc(h.result)}</span></h3><p>\${esc(h.level)} · \${esc(h.roleType)} · \${esc(h.type)}</p></div><time class="honor-date">\${esc(h.date)}</time><button class="detail" data-honor="\${esc(h.id)}">详情 →</button></div>\`;
}`;

r = r.slice(0, start) + fn + r.slice(end);
fs.writeFileSync("js/render.js", r, "utf8");

// ---------- 2. 样式：重写 honor.css ----------
const css = `/* ==========================================================
   honor.css — 荣誉列表与详情
   风格：细线、低饱和、单一金色强调（国家级）；去掉彩色渐变与卡片阴影
   ========================================================== */

/* 荣誉页容器：弱化成一张干净的白纸 */
.honor-page-list {
  background: transparent;
  border: 0;
  box-shadow: none;
  padding: 4px 0
}

/* 列表行 */
.honor-row {
  position: relative;
  display: grid;
  grid-template-columns: 34px 1fr auto 72px;
  align-items: center;
  gap: 14px;
  padding: 13px 6px;
  border-bottom: 1px solid rgba(30, 120, 100, .09);
  border-radius: 0;
  background: transparent;
  transition: background-color .22s ease, padding-left .22s ease;
  animation: honorIn .45s cubic-bezier(.2, .75, .25, 1) both
}

.honor-row:nth-child(2) { animation-delay: .03s }
.honor-row:nth-child(3) { animation-delay: .06s }
.honor-row:nth-child(4) { animation-delay: .09s }
.honor-row:nth-child(5) { animation-delay: .12s }
.honor-row:nth-child(6) { animation-delay: .15s }
.honor-row:nth-child(7) { animation-delay: .18s }
.honor-row:nth-child(8) { animation-delay: .21s }

.honor-row:last-child { border-bottom: 0 }

.honor-row:hover {
  background: rgba(30, 120, 100, .035);
  padding-left: 10px
}

@keyframes honorIn {
  from { opacity: 0; transform: translateY(6px) }
  to { opacity: 1; transform: none }
}

/* 左侧图标：圆形浅底 + 细线 */
.honor-icon {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #5f8a7d;
  background: #f2f8f5;
  border: 1px solid rgba(30, 120, 100, .1)
}

.honor-icon svg {
  width: 19px;
  height: 19px;
  display: block
}

/* 国家级：左侧细金线 + 金色图标，克制高亮 */
.honor-row.is-national::before {
  content: "";
  position: absolute;
  left: -6px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(180deg, #d9b25c, #b8862f)
}

.honor-row.is-national .honor-icon {
  color: #b8862f;
  background: #fbf6ea;
  border-color: rgba(184, 134, 47, .22)
}

.honor-row.is-national .honor-main h3 {
  color: #2d3c37
}

/* 主信息 */
.honor-main { min-width: 0 }

.honor-main h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.5;
  margin: 0;
  color: #27433d
}

.honor-main p {
  font-size: 11px;
  color: #8fa6a0;
  margin: 3px 0 0;
  letter-spacing: .2px
}

/* 结果：低调细边，不再用彩色渐变块 */
.honor-badge {
  display: inline-block;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: .4px;
  padding: 2px 8px;
  border-radius: 99px;
  border: 1px solid;
  white-space: nowrap;
  background: transparent
}

.honor-badge.gold { color: #a07c26; border-color: rgba(184, 134, 47, .3); background: #fbf6ea }
.honor-badge.silver { color: #6b7985; border-color: rgba(120, 135, 150, .3); background: #f4f7f9 }
.honor-badge.bronze { color: #8a5f43; border-color: rgba(150, 100, 70, .28); background: #faf3ee }
.honor-badge.cert { color: #3f7768; border-color: rgba(60, 130, 110, .24); background: #f1f8f5 }
.honor-badge.muted { color: #8a9793; border-color: rgba(130, 145, 140, .22); background: #f5f7f6 }

.honor-date {
  font-size: 11.5px;
  color: #9aaaa4;
  letter-spacing: .2px;
  font-variant-numeric: tabular-nums
}

.honor-row .detail {
  justify-self: end;
  border: 0;
  background: none;
  color: #4f8a79;
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 0;
  transition: color .2s ease, transform .2s ease
}

.honor-row .detail:hover {
  color: #1f7a65;
  transform: translateX(2px)
}

/* 详情弹窗：三块 */
.honor-detail-meta {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 18px
}

.honor-detail-meta span {
  font-size: 10px;
  font-weight: 600;
  color: #527a6e;
  background: #f2f8f5;
  border: 1px solid rgba(30, 120, 100, .08);
  padding: 4px 9px;
  border-radius: 99px
}

.hd-block {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(30, 120, 100, .09);
  animation: hdIn .45s cubic-bezier(.2, .75, .25, 1) both
}

.hd-block:nth-of-type(2) { animation-delay: .06s }
.hd-block:nth-of-type(3) { animation-delay: .12s }

.hd-block h4 {
  font-size: 10px;
  letter-spacing: 1.2px;
  color: #4f7a6d;
  margin: 0 0 8px;
  text-transform: uppercase;
  font-weight: 700
}

.hd-block p {
  font-size: 13px;
  line-height: 1.9;
  color: #5a746d;
  margin: 0
}

@keyframes hdIn {
  from { opacity: 0; transform: translateY(6px) }
  to { opacity: 1; transform: none }
}

/* 暗色 */
body.dark .honor-row { border-color: rgba(145, 220, 195, .1) }
body.dark .honor-row:hover { background: rgba(145, 220, 195, .05) }
body.dark .honor-icon { background: #132f2a; border-color: rgba(145, 220, 195, .14); color: #8fbfae }
body.dark .honor-main h3 { color: #d7ebe4 }
body.dark .honor-main p, body.dark .honor-date { color: #8aa69d }
body.dark .honor-row.is-national .honor-icon { color: #e0bf74; background: #221f16; border-color: rgba(224, 191, 116, .25) }
body.dark .honor-row.is-national .honor-main h3 { color: #efe6cf }
body.dark .honor-badge.gold { background: #221f16; border-color: rgba(224, 191, 116, .3); color: #e0bf74 }
body.dark .honor-badge.silver { background: #1b2429; border-color: rgba(150, 170, 190, .25); color: #a9bcc9 }
body.dark .honor-badge.bronze { background: #241d18; border-color: rgba(190, 140, 110, .25); color: #c9a184 }
body.dark .honor-badge.cert { background: #142c26; border-color: rgba(110, 200, 170, .22); color: #9bd0bd }
body.dark .honor-badge.muted { background: #1b2422; border-color: rgba(130, 150, 145, .2); color: #93a8a1 }
body.dark .hd-block { border-color: rgba(145, 220, 195, .1) }
body.dark .hd-block h4 { color: #8fbfae }
body.dark .hd-block p { color: #a2c2b8 }

/* 手机：两行网格，日期与详情放第二行 */
@media (max-width: 700px) {
  .honor-row {
    grid-template-columns: 30px 1fr !important;
    grid-template-areas: "icon main" "date action" !important;
    gap: 8px 11px !important;
    padding: 12px 4px
  }
  .honor-icon { grid-area: icon; width: 30px; height: 30px }
  .honor-main { grid-area: main }
  .honor-date { grid-area: date; align-self: center; font-size: 11px }
  .honor-row .detail { grid-area: action; justify-self: end }
  .honor-main h3 { font-size: 12.5px }
  .honor-row.is-national::before { left: -2px }
}

@media (prefers-reduced-motion: reduce) {
  .honor-row, .hd-block { animation: none !important }
  .honor-row, .honor-row .detail { transition: none !important }
}
`;

fs.writeFileSync("css/honor.css", css, "utf8");
console.log("荣誉视觉已升级：类型图标 + 国家级金线 + 细线列表");