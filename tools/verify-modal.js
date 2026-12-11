/* 检查项目预览浮层的生成结果（左图右文 + 挑战指数 + 开发工作 + 技术能力）。
   运行：node tools/verify-modal.js */
const fs = require("fs");

const src = fs.readFileSync("js/render.js", "utf8");
const start = src.indexOf("function openProjectModal");
const end = src.indexOf("function honorRow");
if (start < 0 || end < 0) throw new Error("未找到 openProjectModal");
const code = src.slice(start, end).trim();

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ratingStars = (value, label = "挑战指数", cls = "") => `<span class="rating ${cls}" data-rating="${value}">${label}</span>`;
const artForProject = () => "projects/demo/cover.webp";
const PROJECT_LINKS = { demo: [{ label: "在线体验", url: "https://example.com" }, { label: "查看源码", url: "" }] };
let captured = "";
const openModal = (title, html) => { captured = html; };

const openProjectModal = new Function(
  "esc", "ratingStars", "artForProject", "PROJECT_LINKS", "openModal",
  code + "\nreturn openProjectModal;"
)(esc, ratingStars, artForProject, PROJECT_LINKS, openModal);

const demo = {
  id: "demo", title: "演示项目", summary: "一句话简介（summary）", hook: "一句话定位（hook）",
  description: "完整介绍不应出现", category: "产品", year: "2026", meta: "个人项目",
  tags: ["Vue 3", "FastAPI"], skills: ["数据库设计", "服务器部署"],
  dev: ["设计双向撮合模型", "实现前端与接口"], challenge: 4.5,
};

openProjectModal(demo);
const checks = {
  "左侧区块": captured.includes("preview-left"),
  "右侧区块": captured.includes("preview-right"),
  "完整封面容器": captured.includes("preview-media"),
  "标题": captured.includes("preview-title"),
  "一句话定位优先 hook": captured.includes("一句话定位（hook）") && !captured.includes("一句话简介（summary）"),
  "挑战指数星级": captured.includes('data-rating="4.5"'),
  "我的开发工作标题": captured.includes("我的开发工作"),
  "开发工作内容": captured.includes("设计双向撮合模型") && captured.includes("实现前端与接口"),
  "开发工作容器": captured.includes("preview-dev"),
  "技术与能力标题": captured.includes("技术与能力"),
  "技术+能力标签合并": captured.includes("数据库设计") && captured.includes("服务器部署") && captured.includes("Vue 3"),
  "主按钮查看详情": captured.includes("查看项目详情") && captured.includes("primary-btn"),
  "次按钮外链": captured.includes("在线体验") && captured.includes("secondary-btn"),
  "详情页链接": captured.includes('href="projects/demo/index.html"'),
  "完整介绍未塞进浮层": !captured.includes("完整介绍"),
  "无 undefined": !captured.includes("undefined"),
};

let ok = true;
for (const [name, pass] of Object.entries(checks)) {
  console.log((pass ? "✔ " : "✘ ") + name);
  if (!pass) ok = false;
}

// 有 previewTags 时应优先使用浮层专用标签
openProjectModal({ ...demo, previewTags: ["浮层专用标签A", "浮层专用标签B"] });
if (!captured.includes("浮层专用标签A") || captured.includes("Vue 3")) {
  console.log("✘ previewTags 未优先");
  ok = false;
} else {
  console.log("✔ previewTags 优先");
}

console.log(ok ? "浮层验证通过" : "存在问题");
process.exit(ok ? 0 : 1);