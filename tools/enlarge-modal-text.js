/* 调大预览浮层字号（正文优先），只改 .modal-project 相关规则。
   运行：node tools/enlarge-modal-text.js */
const fs = require("fs");
const file = "css/modal.css";
let s = fs.readFileSync(file, "utf8");

function setFont(sel, val) {
  const re = new RegExp("(" + sel + "\\s*\\{[^}]*font-size:)([0-9.]+)px");
  if (!re.test(s)) {
    console.log("未找到:", sel);
    return;
  }
  s = s.replace(re, "$1" + val + "px");
}

setFont("\\.preview-title", 20);
setFont("\\.preview-hook", 14);                       // 正文
setFont("\\.preview-dev li", 13);                     // 开发工作正文
setFont("\\.preview-dev h4,\\s*\\.preview-skills h4", 10);
setFont("\\.preview-skills \\.tag", 11.5);
setFont("\\.modal-meta span", 10.5);
setFont("\\.preview-actions \\.primary-btn", 13);
setFont("\\.preview-secondary \\.secondary-btn", 12);

// 字号变大后行高略收，避免占用过多高度
s = s.replace("line-height:1.95;\n  color:#6a867f", "line-height:1.85;\n  color:#6a867f");
s = s.replace("line-height:1.75;\n  color:#55786f", "line-height:1.7;\n  color:#55786f");

fs.writeFileSync(file, s, "utf8");
console.log("浮层字号已调大");