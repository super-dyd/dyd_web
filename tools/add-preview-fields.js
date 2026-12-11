/* 给项目数据补充浮层用的 hook（一句话定位）与 skills（技术与能力）。
   运行：node tools/add-preview-fields.js */
const fs = require("fs");
const file = "js/data.js";
let s = fs.readFileSync(file, "utf8");

const items = [
  [
    "projects/qingqiao/cover.webp",
    '      hook: "围绕具体学习需求进行双向撮合的时段（Slot）交易平台。",\n' +
    '      skills: ["Python", "数据库设计", "服务器部署", "系统架构"],\n',
  ],
  ["projects/xinghuan/cover.svg", '      skills: ["算法设计", "性能优化", "并发处理"],\n'],
  ["projects/microgrid/cover.svg", '      skills: ["数学建模", "数据分析", "优化求解"],\n'],
  ["projects/virtual-lab/cover.svg", '      skills: ["前端开发", "交互设计", "教学产品"],\n'],
  ["projects/edge-ai/cover.svg", '      skills: ["模型部署", "隐私计算", "端侧推理"],\n'],
];

for (const [img, insert] of items) {
  const anchor = `      image: "${img}",`;
  if (!s.includes(anchor)) {
    console.log("未找到:", anchor);
    continue;
  }
  if (s.includes(insert.trim().split("\n")[0])) {
    console.log("已存在，跳过:", img);
    continue;
  }
  s = s.replace(anchor, insert + anchor);
}

fs.writeFileSync(file, s, "utf8");
console.log("已补充 hook / skills 字段");