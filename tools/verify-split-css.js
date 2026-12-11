/* 验证 CSS 拆分前后所有顶层规则块内容一致（忽略顺序与注释）。
   运行：node tools/verify-split-css.js */
const fs = require("fs");

function parse(text, stripHeader) {
  let s = text;
  if (stripHeader) s = s.slice(s.indexOf("*/") + 2);

  const blocks = [];
  let buf = "";
  let depth = 0;
  let paren = 0;
  let inStr = null;
  let inComment = false;
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    const nx = s[i + 1];
    if (inComment) { buf += ch; if (ch === "*" && nx === "/") { buf += "/"; i += 2; inComment = false; continue; } i++; continue; }
    if (inStr) { buf += ch; if (ch === inStr && s[i - 1] !== "\\") inStr = null; i++; continue; }
    if (ch === "/" && nx === "*") { inComment = true; buf += ch; i++; continue; }
    if (ch === "'" || ch === '"') { inStr = ch; buf += ch; i++; continue; }
    if (ch === "(") { paren++; buf += ch; i++; continue; }
    if (ch === ")") { paren--; buf += ch; i++; continue; }
    if (ch === "{") { depth++; buf += ch; i++; continue; }
    if (ch === "}") { depth--; buf += ch; i++; if (depth === 0) { blocks.push(buf.trim()); buf = ""; } continue; }
    if (ch === ";" && depth === 0 && paren === 0) { buf += ch; i++; blocks.push(buf.trim()); buf = ""; continue; }
    buf += ch;
    i++;
  }
  return blocks.filter(Boolean);
}

const orig = parse(fs.readFileSync("style.css", "utf8"), true);
const files = ["base", "nav", "home", "pages", "modal", "dark", "responsive"];
let split = [];
for (const f of files) split = split.concat(parse(fs.readFileSync(`css/${f}.css`, "utf8"), true));

const norm = (b) => b.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, "").trim();
const A = orig.map(norm).sort();
const B = split.map(norm).sort();

console.log("原顶层块:", A.length, "拆分后:", B.length, A.length === B.length ? "✔ 数量一致" : "✘ 数量不一致");

let diff = 0;
const n = Math.min(A.length, B.length);
for (let k = 0; k < n; k++) {
  if (A[k] !== B[k]) {
    diff++;
    if (diff <= 3) console.log("差异块:", A[k].slice(0, 100), "\n   VS:", B[k].slice(0, 100));
  }
}
console.log(diff ? `✘ ${diff} 个块内容不一致` : "✔ 所有规则块内容一致");
process.exit(A.length === B.length && diff === 0 ? 0 : 1);