/* 更新页面里的 CSS / JS 引用到新目录。
   运行：node tools/update-refs.js */
const fs = require("fs");

// 主站：CSS 指向 css/main.css，JS 改为 4 个按顺序加载
const idx = "index.html";
let home = fs.readFileSync(idx, "utf8");
home = home.replace('href="style.css"', 'href="css/main.css"');
home = home.replace(
  '<script src="script.js"></script>',
  '<script src="js/data.js"></script>\n' +
  '  <script src="js/core.js"></script>\n' +
  '  <script src="js/render.js"></script>\n' +
  '  <script src="js/app.js"></script>'
);
fs.writeFileSync(idx, home, "utf8");

// 5 个项目详情页：指向 css/main.css 与 css/detail.css
const dirs = ["qingqiao", "xinghuan", "microgrid", "virtual-lab", "edge-ai"];
for (const d of dirs) {
  const f = `projects/${d}/index.html`;
  let s = fs.readFileSync(f, "utf8");
  s = s.replace('href="../../style.css"', 'href="../../css/main.css"');
  s = s.replace('href="../../detail.css"', 'href="../../css/detail.css"');
  fs.writeFileSync(f, s, "utf8");
}

console.log("引用已更新");