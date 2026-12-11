/* 调整浮层尺寸：整体加宽、左列加大，并加入“我的开发工作”样式。
   运行：node tools/adjust-modal-css.js */
const fs = require("fs");
const file = "css/modal.css";
let s = fs.readFileSync(file, "utf8");

s = s.replace("width:min(880px,94vw)", "width:min(980px,94vw)");
s = s.replace("grid-template-columns:40% 1fr", "grid-template-columns:46% 1fr");

const anchor = ".preview-skills {";
const devCss = `.preview-dev {
  margin:0 0 16px
}

.preview-dev h4 {
  font-size:10px;
  letter-spacing:.8px;
  color:#0f7d64;
  margin:0 0 8px;
  text-transform:uppercase;
  font-weight:800
}

.preview-dev ul {
  margin:0;
  padding:0;
  list-style:none;
  display:flex;
  flex-direction:column;
  gap:6px
}

.preview-dev li {
  position:relative;
  padding-left:15px;
  font-size:12px;
  line-height:1.75;
  color:#55786f
}

.preview-dev li:before {
  content:"";
  position:absolute;
  left:0;
  top:8px;
  width:6px;
  height:6px;
  border-radius:50%;
  background:#2bc39a
}

`;

if (!s.includes(".preview-dev {")) {
  if (!s.includes(anchor)) throw new Error("未找到 .preview-skills");
  s = s.replace(anchor, devCss + anchor);
}

fs.writeFileSync(file, s, "utf8");
console.log("浮层宽度、左右比例、开发工作样式已更新");