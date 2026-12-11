/* 验证 JS 拆分：每个文件语法、关键内容、加载顺序、声明是否重名。
   运行：node tools/verify-split-js.js */
const fs = require("fs");
const vm = require("vm");

const files = ["js/data.js", "js/core.js", "js/render.js", "js/app.js"];
let ok = true;

// 1) 每个文件单独编译（只检查语法，不执行）
for (const f of files) {
  try {
    new vm.Script(fs.readFileSync(f, "utf8"));
    console.log("✔ 语法", f);
  } catch (e) {
    ok = false;
    console.log("✘ 语法", f, e.message);
  }
}

// 2) 关键内容在正确的文件里
const data = fs.readFileSync("js/data.js", "utf8");
const core = fs.readFileSync("js/core.js", "utf8");
const render = fs.readFileSync("js/render.js", "utf8");
const app = fs.readFileSync("js/app.js", "utf8");
const checks = {
  "data.js 含 PORTFOLIO_DATA": data.includes("const PORTFOLIO_DATA"),
  "core.js 含 svgArt / esc": core.includes("function svgArt") && core.includes("function esc"),
  "render.js 含 renderHome / openProjectModal": render.includes("function renderHome") && render.includes("function openProjectModal"),
  "app.js 含点击委托与初始化": app.includes('addEventListener("click"') && app.includes("renderHome();"),
};
for (const [name, pass] of Object.entries(checks)) {
  console.log((pass ? "✔ " : "✘ ") + name);
  if (!pass) ok = false;
}

// 3) 顶层声明不能重名（多个 script 共享全局作用域）
const decls = (s) => [...s.matchAll(/^(?:const|let|async function|function)\s+([A-Za-z_]\w*)/gm)].map((m) => m[1]);
const all = files.flatMap((f) => decls(fs.readFileSync(f, "utf8")));
const seen = new Set();
const dup = all.filter((x) => (seen.has(x) ? true : (seen.add(x), false)));
console.log(dup.length ? "✘ 重复声明: " + dup.join(", ") : "✔ 无重复声明");
if (dup.length) ok = false;

// 4) index.html 的 script 加载顺序
const idx = fs.readFileSync("index.html", "utf8");
const pos = files.map((f) => idx.indexOf(f));
const ordered = pos.every((v, i) => v > 0 && (i === 0 || v > pos[i - 1]));
console.log(ordered ? "✔ script 加载顺序正确" : "✘ script 加载顺序错误");
if (!ordered) ok = false;

// 5) CSS 入口引用
console.log(idx.includes('href="css/main.css"') ? "✔ 引用 css/main.css" : "✘ 未引用 css/main.css");

console.log(ok ? "JS 拆分验证通过" : "存在问题");
process.exit(ok ? 0 : 1);