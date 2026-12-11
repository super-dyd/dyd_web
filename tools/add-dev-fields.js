/* 给项目数据补充 dev（我的开发工作），用于浮层展示开发能力。
   运行：node tools/add-dev-fields.js */
const fs = require("fs");
const file = "js/data.js";
let s = fs.readFileSync(file, "utf8");

const items = [
  [
    "projects/qingqiao/cover.webp",
    '      dev: ["设计双向撮合与 Slot 时段交易模型", "用 Vue 3 搭建前端、FastAPI 提供接口", "完成 openGauss 数据建模与鲲鹏生态适配"],\n',
  ],
  [
    "projects/xinghuan/cover.svg",
    '      dev: ["设计多租户在线调度策略", "处理资源配额、任务依赖与审计约束", "验证调度协议正确性并优化收益"],\n',
  ],
  [
    "projects/microgrid/cover.svg",
    '      dev: ["建立含 SOC 与电价约束的优化模型", "设计日前计划与日内滚动调整", "用 Python 完成求解与结果分析"],\n',
  ],
  [
    "projects/virtual-lab/cover.svg",
    '      dev: ["设计实验参数与现象映射的交互流程", "用 HTML / JavaScript 实现可视化仿真", "打磨操作反馈与学习引导"],\n',
  ],
  [
    "projects/edge-ai/cover.svg",
    '      dev: ["调研校园端侧 AI 场景与需求", "评估本地推理的延迟与隐私取舍", "整理可部署的产品化方案"],\n',
  ],
];

for (const [img, insert] of items) {
  const anchor = `      image: "${img}",`;
  if (!s.includes(anchor)) {
    console.log("未找到:", anchor);
    continue;
  }
  if (s.includes(insert.trim())) {
    console.log("已存在，跳过:", img);
    continue;
  }
  s = s.replace(anchor, insert + anchor);
}

fs.writeFileSync(file, s, "utf8");
console.log("已补充 dev 字段");