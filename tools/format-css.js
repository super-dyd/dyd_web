/* 把压缩成一行行的 style.css 展开成「每条规则一块、每个属性一行」。
   只增加换行与缩进，不改任何规则内容。原文件备份为 style.min.css。
   运行：node tools/format-css.js */
const fs = require("fs");

const file = "style.css";
const src = fs.readFileSync(file, "utf8");
fs.writeFileSync("style.min.css", src, "utf8");

let out = "";
let indent = 0;
let i = 0;
let inStr = null;
let inComment = false;
let paren = 0;
const pad = () => "  ".repeat(indent);

while (i < src.length) {
  const ch = src[i];
  const nx = src[i + 1];

  // 注释：原样保留，结束后换行
  if (inComment) {
    out += ch;
    if (ch === "*" && nx === "/") {
      out += "/";
      i += 2;
      inComment = false;
      out += "\n" + pad();
      continue;
    }
    i++;
    continue;
  }

  // 字符串：引号内一律原样保留
  if (inStr) {
    out += ch;
    if (ch === inStr && src[i - 1] !== "\\") inStr = null;
    i++;
    continue;
  }

  if (ch === "/" && nx === "*") { inComment = true; out += ch; i++; continue; }
  if (ch === "'" || ch === '"') { inStr = ch; out += ch; i++; continue; }
  if (ch === "(") { paren++; out += ch; i++; continue; }
  if (ch === ")") { paren--; out += ch; i++; continue; }

  // 规则块开始
  if (ch === "{") {
    out = out.replace(/\s+$/, "") + " {\n";
    indent++;
    out += pad();
    i++;
    while (i < src.length && /\s/.test(src[i])) i++;
    continue;
  }

  // 规则块结束
  if (ch === "}") {
    out = out.replace(/\s+$/, "") + "\n";
    indent = Math.max(0, indent - 1);
    out += pad() + "}\n";
    if (indent > 0) out += pad();
    i++;
    while (i < src.length && /\s/.test(src[i])) i++;
    continue;
  }

  // 属性分隔：括号外才换行
  if (ch === ";" && paren === 0) {
    out += ";\n" + pad();
    i++;
    while (i < src.length && /\s/.test(src[i])) i++;
    continue;
  }

  // 丢弃原换行与多余空白
  if (ch === "\n" || ch === "\r") { i++; continue; }
  if (ch === " " || ch === "\t") {
    out += " ";
    while (i < src.length && /[ \t]/.test(src[i])) i++;
    continue;
  }

  out += ch;
  i++;
}

const header =
  "/* ==========================================================\n" +
  "   style.css — 全站样式（已展开为多行，方便调试）\n" +
  "   阅读顺序：变量 → 基础 → 导航 → 主页 → 卡片 → 荣誉/简历 →\n" +
  "             页面 → 浮层 → 暗色 → 响应式 → 交互增强\n" +
  "   ========================================================== */\n\n";

fs.writeFileSync(file, header + out.trimEnd() + "\n", "utf8");

const braces = (s) => (s.match(/\{/g) || []).length;
console.log("原规则块:", braces(src), "新规则块:", braces(out), braces(src) === braces(out) ? "✔ 一致" : "✘ 不一致");