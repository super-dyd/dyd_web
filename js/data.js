/* ==========================================================
   script.js — 站点数据与交互
   阅读顺序：
     1. 站点数据 PORTFOLIO_DATA（改内容先改这里）
     2. 项目出口按钮 PROJECT_LINKS
     3. 内置 SVG 占位图（svgArt）
     4. 工具函数（artForProject / esc）
     5. 渲染函数（首页 / 筛选 / 项目 / 荣誉 / 简历 / 联系）
     6. 视图切换、浮层、提示、下载
     7. 事件绑定
     8. 初始化
   ========================================================== */

/* ==========================================================
   1. 站点数据：所有展示内容集中在这里，替换内容无需改页面结构。
      - image 可填本地相对路径，如 projects/qingqiao/cover.webp
      - 没有图片时自动使用内置 SVG 占位图，不会显示破图
      - pdf 可填 files/resume-2026-12.pdf；文件不存在时会给出友好提示
   ========================================================== */
const PORTFOLIO_DATA = {
  projects: [
    {
      id: "qingqiao",
      title: "青桥 · 基于鲲鹏生态的轻教学平台",
      summary: "双向知识匹配，让轻量学习发生。连接具体学习需求、合适的分享者与可预约时段。",
      category: "产品与开发",
      year: "2026",
      meta: "个人项目 · 挑战杯",
      tags: ["Vue 3", "FastAPI", "openGauss", "鲲鹏"],
      hook: "围绕具体学习需求进行双向撮合的时段（Slot）交易平台。",
      skills: ["Python", "数据库设计", "服务器部署", "系统架构"],
      dev: [
        "主导项目从需求分析、方案设计到最终落地的全流程",
        "用户体验与交互设计，提升页面操作的流畅度与丝滑感",
        "借助 AI 进行功能开发、测试与 Bug 修复",
        "在华为鲲鹏服务器上完成环境搭建、部署上线及后续的性能监控与迭代优化",
      ],
      image: "projects/qingqiao/cover.webp",
      description: "青桥不是传统课程售卖平台，而是围绕具体学习需求进行双向撮合：求知者发布需求，分享者提供技能与可用时段，平台以 slot（时段）作为核心交易单元。技术栈包括 Vue 3、FastAPI、openGauss，并围绕鲲鹏生态进行适配。",
      featured: true,
    },
    {
      id: "xinghuan",
      title: "星环算力平台调度",
      summary: "面向多租户工作流的算力资源调度系统，关注资源约束、任务执行与收益。",
      category: "算法与系统",
      year: "2026",
      meta: "数据结构课程设计",
      tags: ["C++", "数据结构", "在线调度"],
      skills: ["算法设计", "性能优化", "并发处理"],
      dev: ["设计多租户在线调度策略", "处理资源配额、任务依赖与审计约束", "验证调度协议正确性并优化收益"],
      image: "projects/xinghuan/cover.svg",
      description: "围绕多机房、多租户与工作流任务，设计在线调度策略，处理资源配额、任务依赖、审计与平台账目等约束。重点探索调度策略、收益优化与协议正确性。",
      featured: true,
    },
    {
      id: "microgrid",
      title: "微电网优化调度模型",
      summary: "融合光伏预测、储能约束与分时电价，构建滚动优化的购电调度方案。",
      category: "算法与建模",
      year: "2025",
      meta: "数学建模项目",
      tags: ["Python", "优化算法", "能源系统"],
      skills: ["数学建模", "数据分析", "优化求解"],
      dev: ["建立含 SOC 与电价约束的优化模型", "设计日前计划与日内滚动调整", "用 Python 完成求解与结果分析"],
      image: "projects/microgrid/cover.svg",
      description: "针对含光伏与储能的微电网场景，建立考虑电池 SOC、充放电功率、预测误差与分时电价的优化模型，并设计日前计划与日内滚动调整策略。",
      featured: true,
    },
    {
      id: "virtual-lab",
      title: "光电效应虚拟仿真实验",
      summary: "将物理实验转化为可交互、可观察、可评估的轻量化虚拟实验。",
      category: "产品与开发",
      year: "2026",
      meta: "课程创新实践",
      tags: ["HTML", "JavaScript", "交互可视化"],
      skills: ["前端开发", "交互设计", "教学产品"],
      dev: ["设计实验参数与现象映射的交互流程", "用 HTML / JavaScript 实现可视化仿真", "打磨操作反馈与学习引导"],
      image: "projects/virtual-lab/cover.svg",
      description: "围绕光电效应实验构建交互式仿真体验，通过参数调节观察实验现象与数据变化，帮助学习者理解核心物理规律。",
      featured: false,
    },
    {
      id: "edge-ai",
      title: "端侧 AI 校园创新探索",
      summary: "面向教育与校园场景，探索低延迟、隐私友好的端侧智能应用。",
      category: "人工智能",
      year: "2026",
      meta: "创新方向探索",
      tags: ["端侧 AI", "嵌入式", "校园"],
      skills: ["模型部署", "隐私计算", "端侧推理"],
      dev: ["调研校园端侧 AI 场景与需求", "评估本地推理的延迟与隐私取舍", "整理可部署的产品化方案"],
      image: "projects/edge-ai/cover.svg",
      description: "围绕校园教育场景探索端侧 AI 的产品化机会，关注本地推理、数据隐私、实时反馈与可部署性。该条目为方向展示，可替换为实际作品。",
      featured: false,
    },
  ],

  honors: [
    {
      id: "h1",
      title: "全国大学生数学建模竞赛 · 一等奖",
      role: "团队负责人 · 全国赛",
      date: "2024.06",
      year: "2024",
      level: "全国级",
      description: "数学建模竞赛获奖展示条目。请根据实际证书核对奖项名称、级别、团队角色与获奖时间。",
      image: "",
    },
    {
      id: "h2",
      title: "“挑战杯”全国大学生课外学术科技作品竞赛",
      role: "核心成员 · 省级赛",
      date: "2025.05",
      year: "2025",
      level: "省级",
      description: "挑战杯竞赛展示条目。可在此补充项目名称、获奖等级、个人贡献与证书图片。",
      image: "",
    },
    {
      id: "h3",
      title: "蓝桥杯程序设计大赛 · 省级一等奖",
      role: "个人参赛 · 江苏省",
      date: "2024.05",
      year: "2024",
      level: "省级",
      description: "蓝桥杯获奖展示条目。请以实际证书信息为准。",
      image: "",
    },
  ],

  resumes: [
    {
      id: "2026.12",
      label: "2026.12 最新版",
      latest: true,
      intro: "最新的个人简历，包含近期项目实践、竞赛经历与技能更新。",
      image: "",
      pdf: "files/resume-2026-12.pdf",
    },
    {
      id: "2025.06",
      label: "2025.06 版",
      latest: false,
      intro: "更新部分项目经历与技能信息，保留阶段性成长记录。",
      image: "",
      pdf: "files/resume-2025-06.pdf",
    },
    {
      id: "2024.08",
      label: "2024.08 版",
      latest: false,
      intro: "早期版本简历，展示基础信息与初期项目经历。",
      image: "",
      pdf: "files/resume-2024-08.pdf",
    },
  ],

  contact: [
    { label: "Email", value: "your.email@example.com", href: "" },
    { label: "GitHub", value: "github.com/yourname", href: "" },
    { label: "个人主页", value: "待补充", href: "" },
  ],
};

/* ==========================================================
   2. 每个项目的“出口”按钮
      - 把 url 填成真实地址即可跳转；留空则点击时提示“待补充”
      - 数组第一个按钮为主按钮（绿色实心），其余为描边按钮
   ========================================================== */
const PROJECT_LINKS = {
  qingqiao: [
    { label: "在线体验", url: "" },
    { label: "查看源码", url: "" },
  ],
  xinghuan: [
    { label: "查看源码", url: "" },
    { label: "项目报告", url: "" },
  ],
  microgrid: [
    { label: "查看论文", url: "" },
    { label: "查看代码", url: "" },
  ],
  "virtual-lab": [
    { label: "在线体验", url: "" },
  ],
  "edge-ai": [
    { label: "了解方向", url: "" },
  ],
};

