/* 强调「我的开发工作」：正文放大、颜色加深、字重加实，小标题略大。
   运行：node tools/emphasize-dev.js */
const fs = require("fs");
const file = "css/modal.css";
let s = fs.readFileSync(file, "utf8");

s = s.replace(
`.preview-dev li {
  position:relative;
  padding-left:16px;
  font-size:13px;
  line-height:1.7;
  color:#55786f
}`,
`.preview-dev li {
  position:relative;
  padding-left:17px;
  font-size:14.5px;
  line-height:1.75;
  color:#3f6158;
  font-weight:500
}`
);

if (!s.includes(".preview-dev h4 {\n  font-size:11px")) {
  s = s.replace(
    ".preview-dev ul {",
    `.preview-dev h4 {
  font-size:11px;
  color:#146b58
}

.preview-dev ul {`
  );
}

fs.writeFileSync(file, s, "utf8");
console.log("「我的开发工作」已放大加粗");