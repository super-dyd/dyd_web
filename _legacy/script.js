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

/* ==========================================================
   3. 内置 SVG 占位图
      没有真实图片时，按项目类型画一张抽象插画，保证离线也完整。
      kind：hero / bridge / server / solar / network / lab / resume
   ========================================================== */
function svgArt(kind, title = "") {
  // 每种图形一套配色：背景色、渐变色、点缀色
  const palettes = {
    hero: ["#e9fbf5", "#b9eee0", "#24b895"],
    bridge: ["#f7d6bd", "#8dcfc1", "#1c8d83"],
    server: ["#061c35", "#1d5b8c", "#5bc9ee"],
    solar: ["#d8f3fb", "#6ab7c9", "#e9c46a"],
    network: ["#071e3c", "#155f91", "#4be0c0"],
    lab: ["#e7f7f0", "#a8e8d3", "#198c75"],
    resume: ["#edf4ff", "#b7d3f5", "#3274b8"],
  };
  const p = palettes[kind] || palettes.hero;

  // 先按类型画出主体场景
  let scene = "";

  if (kind === "hero") {
    scene = `<path d="M0 310 Q160 220 300 300 T640 275 T1000 270 V600 H0Z" fill="#8ed9c5" opacity=".28"/><ellipse cx="720" cy="440" rx="270" ry="42" fill="#30b997" opacity=".18"/><g transform="translate(520 100)"><path d="M30 250 L70 65 Q75 45 100 40 L470 0 Q495 -3 490 24 L465 245Z" fill="#8bd8cf" stroke="#fff" stroke-width="8"/><path d="M65 222 L100 67 L454 27 L431 214Z" fill="#168d92"/><path d="M150 135 l45 -40 m-45 40 l45 40 m100 -80 l-45 40 45 40" fill="none" stroke="#b9fff0" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 255 Q250 220 520 255 L465 292 Q220 315 -20 285Z" fill="#e8fffa" stroke="#42c8a7" stroke-width="7"/></g><circle cx="850" cy="115" r="8" fill="#1dbd9a"/><circle cx="930" cy="180" r="5" fill="#1dbd9a"/>`;
  } else if (kind === "bridge") {
    scene = `<circle cx="790" cy="90" r="58" fill="#fff2d6" opacity=".85"/><path d="M0 280 Q250 240 500 285 T1000 260 V600 H0Z" fill="#5baea7" opacity=".35"/><path d="M80 365 Q500 330 920 360" fill="none" stroke="#315c72" stroke-width="12"/><path d="M250 180 V365 M710 160 V360" stroke="#315c72" stroke-width="12"/><path d="M250 180 Q480 430 710 160" fill="none" stroke="#315c72" stroke-width="7"/><path d="M250 185 L250 350 M310 218 L310 345 M370 250 L370 340 M430 280 L430 335 M490 300 L490 333 M550 280 L550 335 M610 245 L610 342 M670 205 L670 350" stroke="#fff" stroke-width="3" opacity=".8"/>`;
  } else if (kind === "server") {
    scene = `<g transform="translate(250 55)">${[0, 1, 2, 3].map(i => `<rect x="${i * 115}" y="${i * 13}" width="90" height="380" rx="12" fill="#0a2947" stroke="#4ebbe3" stroke-width="3"/><g fill="#6ce4f1">${[0, 1, 2, 3, 4, 5].map(j => `<circle cx="${i * 115 + 18}" cy="${j * 55 + 35}" r="5"/>`).join("")}</g><path d="M${i * 115 + 35} 35 h40 M${i * 115 + 35} 90 h40 M${i * 115 + 35} 145 h40 M${i * 115 + 35} 200 h40" stroke="#397da7" stroke-width="5"/></g>`).join("")}</g>`;
  } else if (kind === "solar") {
    scene = `<circle cx="790" cy="100" r="58" fill="#fff2c6"/><path d="M0 345 Q250 270 480 340 T1000 300 V600 H0Z" fill="#8ac8a7"/><g transform="translate(180 220) skewY(-12)">${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => `<rect x="${c * 105}" y="${r * 62}" width="96" height="52" rx="4" fill="#17678a" stroke="#c4f3ed" stroke-width="3"/>`).join("")).join("")}</g>`;
  } else if (kind === "network") {
    scene = `<g stroke="#37d7c0" stroke-width="2" opacity=".75">${Array.from({ length: 24 }, (_, i) => { let x = (i * 137) % 950 + 20, y = (i * 83) % 470 + 40; return `<path d="M500 290 L${x} ${y}"/>` }).join("")}</g><circle cx="500" cy="290" r="100" fill="#0f6284" opacity=".3"/><circle cx="500" cy="290" r="48" fill="#1bbfba" opacity=".65"/><circle cx="500" cy="290" r="20" fill="#d7fff6"/>${Array.from({ length: 24 }, (_, i) => { let x = (i * 137) % 950 + 20, y = (i * 83) % 470 + 40; return `<circle cx="${x}" cy="${y}" r="5" fill="#7df8df"/>` }).join("")}`;
  } else if (kind === "lab") {
    scene = `<rect x="220" y="90" width="560" height="360" rx="28" fill="#fff" opacity=".7" stroke="#8bd9c4" stroke-width="8"/><path d="M330 340 L420 260 L500 300 L640 165" fill="none" stroke="#119b7b" stroke-width="13" stroke-linecap="round"/><circle cx="640" cy="165" r="18" fill="#25c49b"/><g fill="#168e73"><circle cx="340" cy="180" r="26"/><rect x="310" y="220" width="60" height="12" rx="6"/></g>`;
  } else {
    scene = `<rect x="260" y="35" width="480" height="530" rx="18" fill="#fff" stroke="#b6d0ed" stroke-width="5"/><rect x="310" y="90" width="190" height="20" rx="8" fill="#3676b8"/><circle cx="665" cy="100" r="42" fill="#b7d5f4"/><g fill="#b5c9df">${Array.from({ length: 9 }, (_, i) => `<rect x="310" y="${155 + i * 38}" width="${i % 3 === 0 ? 340 : 270}" height="9" rx="4"/>`).join("")}</g><g fill="#4e88c3">${Array.from({ length: 6 }, (_, i) => `<rect x="310" y="${185 + i * 54}" width="70" height="13" rx="6"/>`).join("")}</g>`;
  }

  // 统一套进外框、渐变背景和底部标题
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><radialGradient id="glow"><stop stop-color="${p[2]}" stop-opacity=".35"/><stop offset="1" stop-color="${p[2]}" stop-opacity="0"/></radialGradient></defs><rect width="1000" height="600" fill="url(#g)"/><circle cx="780" cy="160" r="310" fill="url(#glow)"/>${scene}<text x="48" y="545" fill="${kind === "server" || kind === "network" ? "#d8fff8" : "#267c6d"}" font-family="Arial,sans-serif" font-size="19" letter-spacing="5" opacity=".8">${title.toUpperCase()}</text></svg>`;

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* ==========================================================
   4. 工具函数
   ========================================================== */

// 根据项目 id 决定用哪种占位图；有 image 就优先用真实图片
function artForProject(p) {
  const k =
    p.id === "qingqiao" ? "bridge" :
    p.id === "xinghuan" ? "server" :
    p.id === "microgrid" ? "solar" :
    p.id === "virtual-lab" ? "lab" :
    "network";
  return p.image || svgArt(k, p.title);
}

// 首页 Hero 的背景插画（CSS 变量 --hero-art）
const heroArt = svgArt("hero", "BUILD · CREATE · EXPLORE");
document.documentElement.style.setProperty("--hero-art", `url("${heroArt}")`);

// 转义用户内容里的特殊字符，避免拼 HTML 时出错
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

/* ==========================================================
   5. 渲染函数
   ========================================================== */

// 单张项目卡片（列表用）
function projectCard(p) {
  return `<article class="project-card" data-project="${esc(p.id)}" tabindex="0" role="button" aria-label="查看项目：${esc(p.title)}"><img class="project-image" src="${esc(artForProject(p))}" alt="${esc(p.title)}" loading="lazy"><div class="project-content"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="tags">${p.tags.map((t, i) => `<span class="tag ${i === 1 ? "blue" : ""}">${esc(t)}</span>`).join("")}</div><div class="project-bottom"><span>${esc(p.meta)} · ${esc(p.year)}</span><span class="project-link">查看项目 →</span></div></div></article>`;
}

// 项目预览浮层：只放“钩子”信息，完整内容在项目独立详情页
function openProjectModal(p) {
  // 项目数据里配置的出口按钮
  const links = (PROJECT_LINKS[p.id] || []).map((l, i) =>
    l.url
      ? `<a class="${i === 0 ? "primary-btn" : "secondary-btn"}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} →</a>`
      : `<a class="${i === 0 ? "primary-btn" : "secondary-btn"}" href="#" data-link-empty>${esc(l.label)} →</a>`
  ).join("");

  // 跳转到该项目独立详情页
  const detail = `<a class="secondary-btn" href="${esc("projects/" + p.id + "/index.html")}">查看完整案例 →</a>`;

  // 分类 / 年份 / 项目类型
  const meta = [p.category, p.year, p.meta].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("");

  openModal("", `<div class="project-preview"><div class="preview-media"><img src="${esc(artForProject(p))}" alt="${esc(p.title)}"></div><div class="preview-info"><div class="modal-meta">${meta}</div><h3 class="preview-title">${esc(p.title)}</h3><p class="preview-summary">${esc(p.summary)}</p><div class="tags" style="margin:0 0 4px">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div><div class="modal-actions">${links}${detail}</div></div></div>`);
}

// 单行荣誉（首页与荣誉页共用）
function honorRow(h) {
  return `<div class="honor-row"><div class="trophy">♛</div><div><h3>${esc(h.title)}</h3><p>${esc(h.role)}</p></div><time class="honor-date">${esc(h.date)}</time><button class="detail" data-honor="${esc(h.id)}">详情 →</button></div>`;
}

// 简历预览图：有 image 用图片，否则用占位图
function resumePreview(r) {
  return r.image || svgArt("resume", "CURRICULUM VITAE · " + r.id);
}

// 首页：精选项目、最近荣誉、简历预览
function renderHome() {
  document.getElementById("featuredProjects").innerHTML =
    PORTFOLIO_DATA.projects.filter(p => p.featured).map(projectCard).join("");

  document.getElementById("homeHonors").innerHTML =
    [...PORTFOLIO_DATA.honors].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(honorRow).join("");

  document.getElementById("homeResumeImage").src = resumePreview(PORTFOLIO_DATA.resumes[0]);

  document.getElementById("homeResumeTimeline").innerHTML =
    PORTFOLIO_DATA.resumes.map(r => `<button class="resume-version ${r.latest ? "active" : ""}" data-resume="${esc(r.id)}"><strong>${esc(r.label)}</strong>${r.latest ? '<span class="latest">最新</span>' : ""}<small>${esc(r.intro)}</small></button>`).join("");
}

// 当前项目分类筛选
let activeFilter = "全部";

function renderFilters() {
  const cats = ["全部", ...new Set(PORTFOLIO_DATA.projects.map(p => p.category))];
  document.getElementById("projectFilters").innerHTML =
    cats.map(c => `<button class="filter-btn ${c === activeFilter ? "active" : ""}" data-filter="${esc(c)}" aria-pressed="${c === activeFilter}">${esc(c)}</button>`).join("");
}

// 防止快速切换筛选时动画错乱
let projectRenderToken = 0;

// 项目列表：分类 + 搜索 + 入场动画
async function renderProjects({ animate = true } = {}) {
  const grid = document.getElementById("allProjects");
  const q = document.getElementById("projectSearch").value.trim().toLowerCase();

  // 同时按分类和关键词过滤
  const list = PORTFOLIO_DATA.projects.filter(p =>
    (activeFilter === "全部" || p.category === activeFilter) &&
    [p.title, p.summary, p.category, ...p.tags].join(" ").toLowerCase().includes(q)
  );

  const nextHTML = list.length
    ? list.map(projectCard).join("")
    : '<div class="empty" style="grid-column:1/-1">没有找到匹配的项目，试试其他关键词。</div>';

  const token = ++projectRenderToken;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 先让旧列表淡出，再替换，避免闪跳
  if (animate && !reduceMotion && grid.children.length) {
    const fade = grid.animate(
      [{ opacity: 1, transform: "translateY(0)" }, { opacity: .32, transform: "translateY(5px)" }],
      { duration: 115, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }
    );
    try { await fade.finished; } catch (_) {}
    if (token !== projectRenderToken) return;
  }

  grid.innerHTML = nextHTML;

  // 新卡片逐张入场
  if (animate && !reduceMotion) {
    [...grid.children].forEach((card, i) => {
      card.animate(
        [{ opacity: 0, transform: "translateY(13px) scale(.985)", filter: "blur(3px)" },
         { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" }],
        { duration: 390, delay: Math.min(i * 48, 192), easing: "cubic-bezier(.2,.75,.25,1)", fill: "both" }
      );
    });
  } else {
    [...grid.children].forEach(card => { card.style.opacity = "1"; card.style.transform = "none"; });
  }
}

// 荣誉页：按年份分组
function renderHonors() {
  const list = [...PORTFOLIO_DATA.honors].sort((a, b) => b.date.localeCompare(a.date));
  let year = "";
  document.getElementById("allHonors").innerHTML = list.map(h => {
    const y = h.year || h.date.slice(0, 4);
    const heading = y !== year ? `<div class="year-label">${esc(y)}</div>` : "";
    year = y;
    return heading + honorRow(h);
  }).join("") || '<div class="empty">暂时还没有添加荣誉。</div>';
}

// 当前选中的简历版本
let selectedResume = PORTFOLIO_DATA.resumes[0]?.id;

// 切换简历版本：更新大图、标题、说明、状态和右侧时间线
function setResume(id) {
  const r = PORTFOLIO_DATA.resumes.find(x => x.id === id);
  if (!r) return;
  selectedResume = id;

  const img = resumePreview(r);
  const resumeImg = document.getElementById("resumeImage");
  const resumeFrame = resumeImg.closest(".resume-visual");
  resumeFrame.classList.add("is-switching");
  resumeImg.onload = () => resumeFrame.classList.remove("is-switching");
  resumeImg.src = img;
  if (resumeImg.complete) resumeFrame.classList.remove("is-switching");

  document.getElementById("resumeHeading").textContent = r.label;
  document.getElementById("resumeIntro").textContent = r.intro;
  document.getElementById("resumeState").textContent = r.pdf ? "PDF 路径：" + r.pdf : "PDF 文件尚未配置";
  document.getElementById("resumeTimeline").innerHTML =
    PORTFOLIO_DATA.resumes.map(x => `<button class="resume-version ${x.id === id ? "active" : ""}" data-resume="${esc(x.id)}"><strong>${esc(x.label)}</strong>${x.latest ? '<span class="latest">最新</span>' : ""}<small>${esc(x.intro)}</small></button>`).join("");
}

// 关于页：联系方式列表
function renderContact() {
  document.getElementById("contactList").innerHTML =
    PORTFOLIO_DATA.contact.map(c => `<div class="contact-line"><span>${esc(c.label)}</span>${c.href ? `<a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.value)}</a>` : `<span>${esc(c.value)}</span>`}</div>`).join("");
}

/* ==========================================================
   6. 视图切换、浮层、提示、下载
   ========================================================== */

// 切换主站视图（不跳页、不刷新）
function showView(name) {
  const target = document.getElementById("view-" + name);
  if (!target) return;

  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v === target));
  document.querySelectorAll(".nav-links button").forEach(b => b.classList.toggle("active", b.dataset.view === name));
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  window.scrollTo({
    top: 0,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });

  if (name === "resume") setResume(selectedResume);
}

// 底部轻提示
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
}

const backdrop = document.getElementById("modalBackdrop");

// 打开浮层
function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  backdrop.classList.add("show");
  document.getElementById("modalClose").focus();
}

// 关闭浮层
function closeModal() {
  backdrop.classList.remove("show");
}

// 下载简历：读取当前版本的 pdf 路径
function fileDownload() {
  const r = PORTFOLIO_DATA.resumes.find(x => x.id === selectedResume);
  if (!r?.pdf) {
    toast("请先在 PORTFOLIO_DATA 中填写 PDF 路径。");
    return;
  }
  const a = document.createElement("a");
  a.href = r.pdf;
  a.download = `杜易达-简历-${r.id}.pdf`;
  a.click();
  toast("已尝试打开简历文件；若未下载，请检查 PDF 路径。");
}

/* ==========================================================
   7. 事件绑定
   ========================================================== */

// 全局点击委托：所有按钮/卡片共用一个监听，顺序从上到下匹配
document.addEventListener("click", e => {
  // 空链接：提示待补充
  const emptyLink = e.target.closest("[data-link-empty]");
  if (emptyLink) {
    e.preventDefault();
    toast("该链接待补充，替换为真实地址后即可跳转。");
    return;
  }

  // 顶部导航：切换视图
  const view = e.target.closest("[data-view]");
  if (view) {
    e.preventDefault();
    showView(view.dataset.view);
    return;
  }

  // “查看更多”等按钮：切换指定视图
  const go = e.target.closest("[data-go]");
  if (go) {
    showView(go.dataset.go);
    return;
  }

  // 项目分类筛选
  const filter = e.target.closest("[data-filter]");
  if (filter) {
    activeFilter = filter.dataset.filter;
    renderFilters();
    renderProjects();
    return;
  }

  // 浮层内截图：点缩略图换大图（当前精简浮层未使用，保留兼容）
  const shot = e.target.closest("[data-shot]");
  if (shot) {
    const hero = document.querySelector(".modal-hero");
    if (hero) hero.src = shot.src;
    return;
  }

  // 点项目卡片：打开预览浮层
  const proj = e.target.closest("[data-project]");
  if (proj) {
    const p = PORTFOLIO_DATA.projects.find(x => x.id === proj.dataset.project);
    if (p) openProjectModal(p);
    return;
  }

  // 点荣誉详情
  const honor = e.target.closest("[data-honor]");
  if (honor) {
    const h = PORTFOLIO_DATA.honors.find(x => x.id === honor.dataset.honor);
    if (h) {
      openModal(h.title, `<p>${esc(h.description)}</p><p>获奖时间：${esc(h.date)}　·　级别：${esc(h.level)}<br>参赛角色：${esc(h.role)}</p>${h.image ? `<img class="modal-media" src="${esc(h.image)}" alt="证书图片">` : '<div class="empty">证书图片位置预留：在 honors 对应数据的 image 字段填写图片路径。</div>'}`);
    }
    return;
  }

  // 简历版本切换
  const resume = e.target.closest("[data-resume]");
  if (resume) {
    setResume(resume.dataset.resume);
    const r = PORTFOLIO_DATA.resumes.find(x => x.id === resume.dataset.resume);
    const homeImg = document.getElementById("homeResumeImage");
    if (homeImg) homeImg.src = resumePreview(r);
    document.getElementById("homeResumeState").textContent = "当前：" + r.label;
    document.querySelectorAll("#homeResumeTimeline .resume-version").forEach(b => b.classList.toggle("active", b.dataset.resume === r.id));
    return;
  }
});

// 搜索框输入：实时过滤项目
document.getElementById("projectSearch").addEventListener("input", renderProjects);

// 手机端菜单开关
document.getElementById("menuToggle").addEventListener("click", () => {
  const n = document.getElementById("navLinks");
  n.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(n.classList.contains("open")));
});

// 明暗主题切换
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("themeToggle").textContent = document.body.classList.contains("dark") ? "☾" : "☼";
});

// 顶部下载按钮：先切到简历视图再下载
document.getElementById("headerDownload").addEventListener("click", () => {
  showView("resume");
  fileDownload();
});

// 简历区下载按钮
document.getElementById("resumeDownload").addEventListener("click", fileDownload);

// 浮层关闭按钮
document.getElementById("modalClose").addEventListener("click", closeModal);

// 点浮层背景关闭
backdrop.addEventListener("click", e => {
  if (e.target === backdrop) closeModal();
});

// 键盘：Esc 关闭浮层；Enter/空格 打开聚焦的项目卡片
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal();
    return;
  }
  if ((e.key === "Enter" || e.key === " ") && e.target.closest(".project-card[data-project]")) {
    e.preventDefault();
    e.target.closest(".project-card").click();
  }
});

/* ==========================================================
   8. 初始化
   ========================================================== */
renderHome();
renderFilters();
renderProjects({ animate: false });
renderHonors();
setResume(selectedResume);
renderContact();

// 支持 index.html#projects 这类链接直接定位到对应视图（详情页“返回作品集”会用到）
const initialView = (location.hash || "").slice(1);
if (initialView && document.getElementById("view-" + initialView)) showView(initialView);