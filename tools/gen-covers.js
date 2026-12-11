/* 一次性小工具：把 script.js 里现有的内联 SVG 封面图，
   导出成 projects/<项目>/cover.svg，供“一项目一文件夹”使用。
   以后想重新生成封面时，在本目录执行：node tools/gen-covers.js */
const fs = require("fs");
const path = require("path");

const src = fs.readFileSync("script.js", "utf8");
const start = src.indexOf("function svgArt");
const end = src.indexOf("function artForProject");
if (start < 0 || end < 0) throw new Error("未在 script.js 中找到 svgArt 函数");

const code = src.slice(start, end).trim();
const svgArt = eval("(" + code + ")");

// 与 script.js 中 artForProject 的映射保持一致
const map = {
  qingqiao: ["bridge", "青桥 · 基于鲲鹏生态的轻教学平台"],
  xinghuan: ["server", "星环算力平台调度"],
  microgrid: ["solar", "微电网优化调度模型"],
  "virtual-lab": ["lab", "光电效应虚拟仿真实验"],
  "edge-ai": ["network", "端侧 AI 校园创新探索"],
};

for (const [id, [kind, title]] of Object.entries(map)) {
  const dir = path.join("projects", id);
  fs.mkdirSync(dir, { recursive: true });
  const dataUrl = svgArt(kind, title);
  const svg = decodeURIComponent(dataUrl.split(",").slice(1).join(","));
  const file = path.join(dir, "cover.svg");
  fs.writeFileSync(file, svg, "utf8");
  console.log("已写入", file);
}