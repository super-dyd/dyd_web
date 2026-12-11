/* 更新竞赛与荣誉：12 条数据 + 三块详情 + 列表徽章 + 样式
   运行：node tools/update-honors.js */
const fs = require("fs");

const honors = [
  { id: "h01", title: "团支部风采大赛（院赛） · 第一名", date: "2025.11", year: "2025", result: "第一名", level: "院赛", roleType: "团体", type: "体育表演", role: "团体 · 体育表演",
    description: "与团支部同学组队参加院级风采展示，在体育表演环节获得院赛第一名。",
    growth: "团队协作、舞台表现力、排练组织与时间管理。",
    reflection: "院赛规模较小，成绩有主场因素；后续校赛未能延续优势，说明稳定性不足。", image: "" },
  { id: "h02", title: "校长杯「运动风采」大赛 · 第三名", date: "2025.12", year: "2025", result: "第三名", level: "校级", roleType: "团体", type: "体育表演", role: "团体 · 体育表演",
    description: "代表学院参加校级运动风采大赛，团队获得第三名。",
    growth: "跨年级协作、体能与动作编排、临场应变。",
    reflection: "训练周期短，动作完成度有提升空间；校级竞争更激烈，暴露了体能储备不足。", image: "" },
  { id: "h03", title: "团支部风采大赛（校赛） · 优秀奖", date: "2025.12", year: "2025", result: "优秀奖", level: "校级", roleType: "团体", type: "体育表演", role: "团体 · 体育表演",
    description: "院赛后进入校赛，团队获得优秀奖。",
    growth: "在更高舞台保持配合，抗压与临场调整。",
    reflection: "从院赛第一到校赛优秀奖，成绩波动较大；需要更系统的训练与稳定发挥。", image: "" },
  { id: "h04", title: "华为 HCIA-AI 专业认证", date: "2025.12", year: "2025", result: "认证通过", level: "企业级", roleType: "个人", type: "证书", role: "个人 · 证书",
    description: "系统学习 AI 基础、机器学习与华为 AI 解决方案，通过 HCIA-AI 认证。",
    growth: "AI 基础知识体系、模型与算法概念、认证式学习与时间规划。",
    reflection: "偏理论，缺少完整项目落地；后续需要用实际项目把知识串起来。", image: "" },
  { id: "h05", title: "全国大学生英语竞赛（C 类） · 三等奖", date: "2026.04", year: "2026", result: "三等奖", level: "国家级", roleType: "个人", type: "学科竞赛", role: "个人 · 学科竞赛",
    description: "参加全国大学生英语竞赛 C 类，获得国家级三等奖。",
    growth: "英语阅读、听力与应试策略。",
    reflection: "准备时间有限，词汇与写作仍是短板；需要长期积累而非临考突击。", image: "" },
  { id: "h06", title: "华为高级工程师培训证书", date: "2026.08", year: "2026", result: "培训通过", level: "企业级", roleType: "个人", type: "证书", role: "个人 · 证书",
    description: "参加华为高级工程师培训并通过考核，获得培训证书。",
    growth: "工程实践方法、企业级开发规范与团队协作流程。",
    reflection: "培训偏课堂，真实工程复杂度更高；需要更多项目实战来消化。", image: "" },
  { id: "h07", title: "「百度之星」程序设计竞赛 · 参赛", date: "2026.09", year: "2026", result: "未获奖", level: "企业级", roleType: "个人", type: "专业竞赛", role: "个人 · 专业竞赛",
    description: "参加百度之星程序设计竞赛，未获奖。",
    growth: "算法思维、限时编码与调试能力。",
    reflection: "暴露了算法广度与手速不足，赛前训练不够系统；需要按专题刷题并复盘错题。", image: "" },
  { id: "h08", title: "全国大学生数学建模大赛 · 参赛", date: "2026.09", year: "2026", result: "未获奖", level: "国家级", roleType: "组队", type: "专业竞赛", role: "组队 · 专业竞赛",
    description: "组队参加全国大学生数学建模大赛，未获奖。",
    growth: "建模思路、分工协作、论文写作与时间管理。",
    reflection: "选题与建模深度不足，论文表达仓促；需要在赛前做完整模拟。", image: "" },
  { id: "h09", title: "华为 HCIA-Kunpeng 专业认证", date: "2026.10", year: "2026", result: "认证通过", level: "企业级", roleType: "个人", type: "证书", role: "个人 · 证书",
    description: "学习鲲鹏计算架构与生态适配，通过 HCIA-Kunpeng 认证。",
    growth: "ARM 架构、鲲鹏生态、服务器部署与迁移适配。",
    reflection: "认证覆盖广但不深，实际项目中的性能调优经验仍不足。", image: "" },
  { id: "h10", title: "华为 HCIA-openEuler 专业认证", date: "2026.10", year: "2026", result: "认证通过", level: "企业级", roleType: "个人", type: "证书", role: "个人 · 证书",
    description: "学习 openEuler 操作系统与运维，通过 HCIA-openEuler 认证。",
    growth: "Linux 系统管理、服务部署与故障排查。",
    reflection: "偏运维基础，缺乏大规模集群与自动化运维实践。", image: "" },
  { id: "h11", title: "华为 ICT 大赛（基础软件赛道） · 参赛", date: "2026.10-11", year: "2026", result: "未获奖", level: "企业级", roleType: "组队", type: "专业竞赛", role: "组队 · 专业竞赛",
    description: "组队参加华为 ICT 大赛基础软件赛道，未获奖。",
    growth: "鲲鹏 / openEuler 环境搭建、团队分工与方案表达。",
    reflection: "方案完整度与创新性不足，现场答辩经验欠缺；需要更早启动并做原型验证。", image: "" },
  { id: "h12", title: "深圳技术大学 ACM「迎新赛」 · 最速解题奖", date: "2026.11", year: "2026", result: "最速解题奖", level: "校级", roleType: "个人", type: "专业竞赛", role: "个人 · 专业竞赛",
    description: "参加校内 ACM 迎新赛，获得最速解题奖。",
    growth: "快速读题、算法选择与编码速度。",
    reflection: "单题速度可以，但整体题量与难度覆盖不足；需要提升稳定性和综合解题能力。", image: "" },
];

// 1) 替换 honors 数组
let d = fs.readFileSync("js/data.js", "utf8");
const start = d.indexOf("  honors: [");
const end = d.indexOf("\n  ],", start) + "\n  ],".length;
if (start < 0 || end <= 0) throw new Error("未找到 honors 数组");
const json = JSON.stringify(honors, null, 2).split("\n").map((l, i) => (i === 0 ? l : "  " + l)).join("\n");
d = d.slice(0, start) + "  honors: " + json + "," + d.slice(end);
fs.writeFileSync("js/data.js", d, "utf8");

// 2) 列表行：结果徽章 + 级别/角色/类型
let r = fs.readFileSync("js/render.js", "utf8");
const oldRow = r.slice(r.indexOf("function honorRow(h) {"), r.indexOf("\n}", r.indexOf("function honorRow(h) {")) + 2);
const newRow = `function honorRow(h) {
  const badge = /第一名|最速/.test(h.result) ? "gold" : /第三名/.test(h.result) ? "silver" : /优秀|三等/.test(h.result) ? "bronze" : /认证|培训/.test(h.result) ? "cert" : "muted";
  return \`<div class="honor-row"><div class="trophy">♛</div><div><h3>\${esc(h.title)} <span class="honor-badge \${badge}">\${esc(h.result)}</span></h3><p>\${esc(h.level)} · \${esc(h.roleType)} · \${esc(h.type)}</p></div><time class="honor-date">\${esc(h.date)}</time><button class="detail" data-honor="\${esc(h.id)}">详情 →</button></div>\`;
}`;
r = r.replace(oldRow, newRow);
fs.writeFileSync("js/render.js", r, "utf8");

// 3) 荣誉详情：简介 / 能力锻炼 / 不足与复盘
let a = fs.readFileSync("js/app.js", "utf8");
const oldModal = a.slice(a.indexOf("openModal(h.title,"), a.indexOf(");", a.indexOf("openModal(h.title,")) + 2);
const newModal = `openModal(h.title, \`<div class="honor-detail"><div class="honor-detail-meta"><span>\${esc(h.level)}</span><span>\${esc(h.roleType)}</span><span>\${esc(h.type)}</span><span>\${esc(h.result)}</span></div><section class="hd-block"><h4>简介</h4><p>\${esc(h.description)}</p></section><section class="hd-block"><h4>能力锻炼</h4><p>\${esc(h.growth)}</p></section><section class="hd-block"><h4>不足与复盘</h4><p>\${esc(h.reflection)}</p></section>\${h.image ? \`<img class="modal-media" src="\${esc(h.image)}" alt="证书图片">\` : ""}</div>\`);`;
a = a.replace(oldModal, newModal);
fs.writeFileSync("js/app.js", a, "utf8");

// 4) 样式
fs.writeFileSync("css/honor.css", `/* 荣誉：结果徽章 + 详情三块（浅色高级感） */
.honor-badge{display:inline-block;margin-left:6px;font-size:9px;font-weight:800;letter-spacing:.5px;padding:2px 7px;border-radius:99px;vertical-align:middle;white-space:nowrap}
.honor-badge.gold{color:#8a6d1f;background:linear-gradient(120deg,#fff4cf,#ffe7a8)}
.honor-badge.silver{color:#5b6b78;background:linear-gradient(120deg,#eef3f7,#dde7ee)}
.honor-badge.bronze{color:#8a5a3a;background:linear-gradient(120deg,#fdf0e6,#f7e0cd)}
.honor-badge.cert{color:#2f6f61;background:linear-gradient(120deg,#e8f7f1,#d7efe6)}
.honor-badge.muted{color:#7c8a86;background:#eef2f0}

.honor-detail-meta{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:18px}
.honor-detail-meta span{font-size:10px;font-weight:800;letter-spacing:.4px;color:#2f6f61;background:#e8f7f1;padding:4px 10px;border-radius:99px}
.hd-block{margin-top:16px;padding-top:14px;border-top:1px solid rgba(30,120,100,.1)}
.hd-block:first-of-type{border-top:0;padding-top:0;margin-top:0}
.hd-block h4{font-size:10px;letter-spacing:1.2px;color:#1f7a65;margin:0 0 8px;text-transform:uppercase;font-weight:800}
.hd-block p{font-size:13px;line-height:1.9;color:#55786f;margin:0}
body.dark .hd-block{border-color:rgba(145,220,195,.12)}
body.dark .hd-block h4{color:#8fbfae}
body.dark .hd-block p{color:#a2c2b8}
`, "utf8");

// 5) 引入 honor.css
let m = fs.readFileSync("css/main.css", "utf8");
if (!m.includes("honor.css")) {
  m = m.replace('@import url("modal.css");', '@import url("honor.css");\n@import url("modal.css");');
  fs.writeFileSync("css/main.css", m, "utf8");
}

console.log("荣誉已更新：12 条");