/* 项目卡片 hover 升级：外圈细环 + 顶部高光 + 丝滑曲线；未开放卡片收敛 hover
   运行：node tools/upgrade-card-hover.js */
const fs = require("fs");

let h = fs.readFileSync("css/home.css", "utf8");

const old = `.project-card {
  display:flex;
  flex-direction:column;
  min-height:320px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:19px;
  overflow:hidden;
  box-shadow:var(--shadow);
  backdrop-filter:blur(12px);
  transition:transform .3s,box-shadow .3s
}

.project-card:hover {
  transform:translateY(-6px);
  box-shadow:0 18px 36px rgba(22,105,84,.15)
}`;

const neu = `.project-card {
  position:relative;
  display:flex;
  flex-direction:column;
  min-height:320px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:19px;
  overflow:hidden;
  box-shadow:var(--shadow);
  backdrop-filter:blur(12px);
  transition:transform .38s cubic-bezier(.2,.75,.25,1),box-shadow .38s cubic-bezier(.2,.75,.25,1),border-color .38s ease
}

/* 顶部一道极细高光，hover 时浮现 */
.project-card::before {
  content:"";
  position:absolute;
  top:0;
  left:18%;
  right:18%;
  height:2px;
  border-radius:2px;
  background:linear-gradient(90deg,transparent,rgba(43,195,154,.85),transparent);
  opacity:0;
  transition:opacity .38s ease;
  z-index:2;
  pointer-events:none
}

.project-card:hover {
  transform:translateY(-6px);
  border-color:rgba(35,185,149,.28);
  box-shadow:0 0 0 1px rgba(35,185,149,.16),0 26px 50px -22px rgba(10,90,72,.34),0 8px 18px -10px rgba(10,90,72,.18)
}

.project-card:hover::before {
  opacity:1
}

/* 未开放卡片：不上浮、不发光，避免误以为能进 */
.project-card.is-locked:hover {
  transform:translateY(-2px);
  border-color:var(--line);
  box-shadow:var(--shadow)
}

.project-card.is-locked:hover::before {
  opacity:0
}`;

if (!h.includes(old)) throw new Error("未找到 project-card 原始块");
h = h.replace(old, neu);

// 图片 hover 稍微明显一点
h = h.replace(
  ".project-card:hover .project-image {\n  transform:scale(1.035)\n}",
  ".project-card:hover .project-image {\n  transform:scale(1.045)\n}"
);

// 暗色 + 减少动态
if (!h.includes("body.dark .project-card:hover")) {
  h += `
body.dark .project-card::before {
  background:linear-gradient(90deg,transparent,rgba(120,240,210,.7),transparent)
}
body.dark .project-card:hover {
  border-color:rgba(145,220,195,.25);
  box-shadow:0 0 0 1px rgba(145,220,195,.15),0 26px 50px -22px rgba(0,0,0,.5)
}
body.dark .project-card.is-locked:hover {
  border-color:rgba(145,220,195,.12);
  box-shadow:var(--shadow)
}
@media(prefers-reduced-motion:reduce) {
  .project-card::before { transition:none !important }
}
`;
}

fs.writeFileSync("css/home.css", h, "utf8");

// 给锁定卡片加 class
let r = fs.readFileSync("js/render.js", "utf8");
r = r.replace(
  'class="project-card" data-project=',
  'class="project-card${p.locked ? " is-locked" : ""}" data-project='
);
fs.writeFileSync("js/render.js", r, "utf8");

console.log("卡片 hover 已升级：外圈细环 + 顶部高光 + 锁定卡片收敛");