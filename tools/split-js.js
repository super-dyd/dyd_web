/* 把 script.js 按职责拆到 js/ 目录：
   data（1 数据 + 2 出口按钮）/ core（3 SVG + 4 工具）/ render（5 渲染）/ app（6-8 交互与初始化）
   按顺序切片，不重排内容。运行：node tools/split-js.js */
const fs = require("fs");

const src = fs.readFileSync("script.js", "utf8");
fs.mkdirSync("js", { recursive: true });

// 找到某个分区标题所在注释块的开头
function at(text) {
  const i = src.lastIndexOf(text); // 取正文中的最后一次，避开文件头“阅读顺序”里的同名列表
  const j = src.lastIndexOf("/* ==========================================================", i);
  return j >= 0 ? j : i;
}

const p3 = at("3. 内置 SVG");
const p5 = at("5. 渲染函数");
const p6 = at("6. 视图切换");

const parts = {
  data: src.slice(0, p3),
  core: src.slice(p3, p5),
  render: src.slice(p5, p6),
  app: src.slice(p6),
};

for (const [k, v] of Object.entries(parts)) {
  fs.writeFileSync(`js/${k}.js`, v, "utf8");
}

// 切片必须无缝覆盖原文件
const joined = parts.data + parts.core + parts.render + parts.app;
const norm = (s) => s.replace(/\s+/g, "");
const ok = norm(joined) === norm(src);
console.log("拼接一致性:", ok ? "✔" : "✘");
console.log("js/data.js / core.js / render.js / app.js 已生成");
process.exit(ok ? 0 : 1);