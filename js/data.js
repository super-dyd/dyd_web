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
      challenge: 3,
      title: "青桥 · 基于鲲鹏生态的轻教学平台",
      summary: "双向知识匹配，让轻量学习发生。连接具体学习需求、合适的分享者与可预约时段。",
      category: "产品与开发",
      year: "2026",
      meta: "个人项目 · 挑战杯",
      tags: ["全栈", "数据库", "操作系统", "Linux", "服务器", "计算机网络"],
      hook: "围绕具体学习需求进行双向撮合的时段（Slot）交易平台。",
      previewTags: ["Vue 3", "Vite", "FastAPI", "Python", "openEuler 操作系统", "openGauss 数据库", "鲲鹏虚拟机", "服务器部署", "系统架构", "需求分析", "用户体验"],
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
      locked: true,
      challenge: 1,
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
      locked: true,
      challenge: 1,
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
      locked: true,
      challenge: 1,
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
      locked: true,
      challenge: 1,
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
    {
      id: "portfolio",
      challenge: 2,
      title: "个人作品集网站",
      summary: "从零搭建的纯静态作品集，零框架零构建，以数据驱动统一呈现项目、荣誉与简历。",
      category: "前端开发",
      year: "2026",
      meta: "个人作品集",
      tags: ["HTML", "CSS", "JavaScript", "响应式设计", "性能优化", "无障碍"],
      hook: "一个内容与结构分离、可随作品增长而平滑扩展的个人门户。",
      previewTags: ["纯静态", "零构建", "CSS 模块化", "数据驱动渲染", "暗色模式", "滚动动效", "目录导航", "附件系统", "性能优化"],
      dev: [
        "从零搭建纯静态站点，零框架零构建，可直接部署到 GitHub Pages",
        "CSS 模块化拆分，暗色模式、滚动动效与响应式统一管理",
        "数据驱动渲染：新增或修改内容只需改一份数据文件",
        "面向移动端的响应式布局与无障碍优化",
      ],
      image: "projects/portfolio/cover.webp",
      description: "一个纯静态的个人作品集门户：数据与结构分离，CSS 模块化，内置暗色模式、滚动动效、目录导航与附件预览下载，零构建即可部署上线。",
      featured: false,
    },
  ],

  honors: [
    {
      "id": "h01",
      "title": "团支部风采大赛（院赛） · 第一名",
      "date": "2025.11",
      "year": "2025",
      "result": "第一名",
      "level": "院赛",
      "roleType": "团体",
      "type": "体育表演",
      "role": "团体 · 体育表演",
      "description": "与团支部同学组队参加院级风采展示，在体育表演环节获得院赛第一名。",
      "growth": "团队协作、舞台表现力、排练组织与时间管理。",
      "reflection": "院赛规模较小，成绩有主场因素；后续校赛未能延续优势，说明稳定性不足。",
      "image": ""
    },
    {
      "id": "h02",
      "title": "校长杯「运动风采」大赛 · 第三名",
      "date": "2025.12",
      "year": "2025",
      "result": "第三名",
      "level": "校级",
      "roleType": "团体",
      "type": "体育表演",
      "role": "团体 · 体育表演",
      "description": "代表学院参加校级运动风采大赛，团队获得第三名。",
      "growth": "跨年级协作、体能与动作编排、临场应变。",
      "reflection": "训练周期短，动作完成度有提升空间；校级竞争更激烈，暴露了体能储备不足。",
      "image": ""
    },
    {
      "id": "h03",
      "title": "团支部风采大赛（校赛） · 优秀奖",
      "date": "2025.12",
      "year": "2025",
      "result": "优秀奖",
      "level": "校级",
      "roleType": "团体",
      "type": "体育表演",
      "role": "团体 · 体育表演",
      "description": "院赛后进入校赛，团队获得优秀奖。",
      "growth": "在更高舞台保持配合，抗压与临场调整。",
      "reflection": "从院赛第一到校赛优秀奖，成绩波动较大；需要更系统的训练与稳定发挥。",
      "image": ""
    },
    {
      "id": "h04",
      "title": "华为 HCIA-AI 专业认证",
      "date": "2025.12",
      "year": "2025",
      "result": "认证通过",
      "level": "企业级",
      "roleType": "个人",
      "type": "证书",
      "role": "个人 · 证书",
      "description": "系统学习 AI 基础、机器学习与华为 AI 解决方案，通过 HCIA-AI 认证。",
      "growth": "AI 基础知识体系、模型与算法概念、认证式学习与时间规划。",
      "reflection": "偏理论，缺少完整项目落地；后续需要用实际项目把知识串起来。",
      "proof": "files/certificates/hcia-ai.pdf",
      "image": ""
    },
    {
      "id": "h05",
      "title": "全国大学生英语竞赛（C 类） · 三等奖",
      "date": "2026.04",
      "year": "2026",
      "result": "三等奖",
      "level": "国家级",
      "roleType": "个人",
      "type": "学科竞赛",
      "role": "个人 · 学科竞赛",
      "description": "参加全国大学生英语竞赛 C 类，获得国家级三等奖。",
      "growth": "英语阅读、听力与应试策略。",
      "reflection": "准备时间有限，词汇与写作仍是短板；需要长期积累而非临考突击。",
      "proof": "files/certificates/全国大学生英语竞赛C类三等奖.png",
      "image": ""
    },
    {
      "id": "h07",
      "title": "「百度之星」程序设计竞赛 · 参赛",
      "date": "2026.09",
      "year": "2026",
      "result": "未获奖",
      "level": "企业级",
      "roleType": "个人",
      "type": "专业竞赛",
      "role": "个人 · 专业竞赛",
      "description": "参加百度之星程序设计竞赛，未获奖。",
      "growth": "算法思维、限时编码与调试能力。",
      "reflection": "暴露了算法广度与手速不足，赛前训练不够系统；需要按专题刷题并复盘错题。",
      "image": ""
    },
    {
      "id": "h08",
      "title": "全国大学生数学建模大赛 · 参赛",
      "date": "2026.09",
      "year": "2026",
      "result": "未获奖",
      "level": "国家级",
      "roleType": "组队",
      "type": "专业竞赛",
      "role": "组队 · 专业竞赛",
      "description": "组队参加全国大学生数学建模大赛，未获奖。",
      "growth": "建模思路、分工协作、论文写作与时间管理。",
      "reflection": "选题与建模深度不足，论文表达仓促；需要在赛前做完整模拟。",
      "image": ""
    },
    {
      "id": "h09",
      "title": "华为 HCIA-Kunpeng 专业认证",
      "date": "2026.10",
      "year": "2026",
      "result": "认证通过",
      "level": "企业级",
      "roleType": "个人",
      "type": "证书",
      "role": "个人 · 证书",
      "description": "学习鲲鹏计算架构与生态适配，通过 HCIA-Kunpeng 认证。",
      "growth": "ARM 架构、鲲鹏生态、服务器部署与迁移适配。",
      "reflection": "认证覆盖广但不深，实际项目中的性能调优经验仍不足。",
      "proof": "files/certificates/hcia-kunpeng.pdf",
      "image": ""
    },
    {
      "id": "h10",
      "title": "华为 HCIA-openEuler 专业认证",
      "date": "2026.10",
      "year": "2026",
      "result": "认证通过",
      "level": "企业级",
      "roleType": "个人",
      "type": "证书",
      "role": "个人 · 证书",
      "description": "学习 openEuler 操作系统与运维，通过 HCIA-openEuler 认证。",
      "growth": "Linux 系统管理、服务部署与故障排查。",
      "reflection": "偏运维基础，缺乏大规模集群与自动化运维实践。",
      "proof": "files/certificates/hcia-openeuler.pdf",
      "image": ""
    },
    {
      "id": "h11",
      "title": "华为 ICT 大赛（基础软件赛道） · 参赛",
      "date": "2026.10-11",
      "year": "2026",
      "result": "未获奖",
      "level": "企业级",
      "roleType": "组队",
      "type": "专业竞赛",
      "role": "组队 · 专业竞赛",
      "description": "组队参加华为 ICT 大赛基础软件赛道，未获奖。",
      "growth": "鲲鹏 / openEuler 环境搭建、团队分工与方案表达。",
      "reflection": "方案完整度与创新性不足，现场答辩经验欠缺；需要更早启动并做原型验证。",
      "image": ""
    },
    {
      "id": "h12",
      "title": "深圳技术大学 ACM「迎新赛」 · 最速解题奖",
      "date": "2026.11",
      "year": "2026",
      "result": "最速解题奖",
      "level": "校级",
      "roleType": "个人",
      "type": "荣誉",
      "role": "个人 · 荣誉",
      "description": "参加校内 ACM 迎新赛，获得最速解题奖。",
      "growth": "快速读题、算法选择与编码速度。",
      "reflection": "单题速度可以，但整体题量与难度覆盖不足；需要提升稳定性和综合解题能力。",
      "image": ""
    },
    {
      "id": "h13",
      "title": "大学英语四级考试（CET-4）",
      "date": "2026.06",
      "year": "2026",
      "result": "通过",
      "level": "国家级",
      "roleType": "个人",
      "type": "证书",
      "role": "个人 · 证书",
      "description": "参加全国大学英语四级考试（CET-4），成绩达到合格线并取得证书。",
      "growth": "英语听力、阅读、写作与翻译的综合训练，以及长期备考的节奏管理。",
      "reflection": "分数并不高，词汇量与写作仍是短板；后续需要靠持续阅读与听力输入，而不是临考突击。",
      "image": ""
    },
    {
      "id": "h14",
      "title": "人工智能学院「AI智挑杯」· 优胜奖",
      "date": "2026.11",
      "year": "2026",
      "result": "优胜奖",
      "level": "院赛",
      "roleType": "个人",
      "type": "挑战杯",
      "role": "个人 · 挑战杯",
      "description": "参加人工智能学院「AI智挑杯」，获得优胜奖。",
      "growth": "AI 应用方案设计、项目表达与答辩、跨学科协作。",
      "reflection": "院级优胜奖，方案完整度可以但创新点不够突出；需要把 AI 能力落到更具体的场景。",
      "image": ""
    },
    {
      "id": "h15",
      "title": "深圳技术大学启航奖学金一等奖",
      "date": "2025.09",
      "year": "2025",
      "result": "一等奖",
      "level": "校级",
      "roleType": "个人",
      "type": "荣誉",
      "role": "个人 · 荣誉",
      "description": "荣获深圳技术大学启航奖学金一等奖，奖励金额壹万元。",
      "growth": "入学阶段的学业表现与综合能力得到认可，也提醒自己保持长期投入。",
      "reflection": "奖学金是起点而非终点；后续需要把精力更多放到项目实践与专业能力上。",
      "proof": "files/certificates/启航奖学金.jpg",
      "image": ""
    },
    {
      "id": "h16",
      "title": "华为鲲鹏高级工程师培训证书",
      "date": "2026.08",
      "year": "2026",
      "result": "培训通过",
      "level": "企业级",
      "roleType": "个人",
      "type": "证书",
      "role": "个人 · 证书",
      "description": "参加华为鲲鹏高级工程师培训（2026-08-20 至 08-22），完成 openEuler、openGauss 迁移与 x86 迁移鲲鹏等课程并通过考核。",
      "growth": "鲲鹏平台迁移、openEuler 与 openGauss 实践、系统调优。",
      "reflection": "培训以课程实践为主，真实生产环境的性能调优经验仍需积累。",
      "proof": "files/certificates/鲲鹏高级工程师培训证书.jpg",
      "image": ""
    }
  ],

  // 简历：真实 PDF 放在 files/ 下，填好 pdf 路径即整份内嵌展示。
  // 未填 pdf 时显示完整 A4 占位图（images/resume-a4.svg），不会出现失效链接。
  resumes: [
    {
      id: "2026.11",
      label: "2026.11 实习版 · 最新",
      latest: true,
      intro: "近期更新版本，聚焦项目实践、竞赛经历与岗位匹配能力。",
      image: "",
      pdf: "files/resume-2026-11.pdf",
    },
    {
      id: "2026.06",
      label: "2026.06 秋招版",
      latest: false,
      intro: "大二秋招时使用的版本，记录当时的项目与技能情况。",
      image: "",
      pdf: "files/resume-2026-06.pdf",
    },
  ],

  // 成绩证书：简历页顶部入口，点击弹出完整大图
  certificates: [
    {
      id: "gaokao-hebei",
      label: "查看河北高考成绩",
      sub: "2025 · 河北省普通高校招生考试",
      image: "images/certificates/gaokao-hebei.webp",
      alt: "2025年河北省高考成绩查询：总分641",
    },
    {
      id: "zhongkao-beijing",
      label: "查看北京中考成绩",
      sub: "2022 · 北京市初中学业水平考试",
      image: "images/certificates/zhongkao-beijing.webp",
      alt: "2022年北京市中考成绩查询：录取总分651",
    },
  ],

  contact: [
    { label: "Email", value: "1779065350@qq.com", href: "mailto:1779065350@qq.com" },
    { label: "GitHub", value: "github.com/super-dyd", href: "https://github.com/super-dyd" },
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
    { label: "在线体验", url: "projects/qingqiao/demo/index.html" },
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
  portfolio: [
    { label: "在线体验", url: "index.html" },
    { label: "查看源码", url: "" },
  ],
};

