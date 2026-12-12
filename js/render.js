/* ==========================================================
   5. 渲染函数
   ========================================================== */

// 单张项目卡片（列表用）
function projectCard(p) {
  const lockTag = p.locked ? '<span class="lock-flag">暂未开放</span>' : "";
  const linkText = p.locked ? "暂未开放" : "查看项目 →";
  return `<article class="project-card${p.locked ? " is-locked" : ""}" data-project="${esc(p.id)}" tabindex="0" role="button" aria-label="查看项目：${esc(p.title)}"><div class="card-media"><img class="project-image" src="${esc(artForProject(p))}" alt="${esc(p.title)}" loading="lazy">${lockTag}</div><div class="project-content"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="tags">${p.tags.map((t, i) => `<span class="tag ${i === 1 ? "blue" : ""}">${esc(t)}</span>`).join("")}</div>${ratingStars(p.challenge)}<div class="project-bottom"><span>${esc(p.meta)} · ${esc(p.year)}</span><span class="project-link">${linkText}</span></div></div></article>`;
}

// 项目预览浮层：只做结论展示，不滚动；完整内容在项目独立详情页
function openProjectModal(p) {
  // 次按钮：在线体验 / 查看源码等外链，统一用描边样式
  const links = (PROJECT_LINKS[p.id] || []).map((l) =>
    l.url
      ? `<a class="secondary-btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`
      : `<a class="secondary-btn" href="#" data-link-empty data-label="${esc(l.label)}">${esc(l.label)}</a>`
  ).join("");

  // 主按钮：跳转到独立详情页
  const detail = `<a class="primary-btn" href="${esc("projects/" + p.id + "/index.html")}">查看项目详情 →</a>`;

  // 基础信息：分类 / 年份 / 项目类型（放在左图下方）
  const meta = [p.category, p.year, p.meta].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join("");

  // 技术与能力：优先用 previewTags（浮层专用），否则合并 tags + skills
  const skillList = (p.previewTags && p.previewTags.length) ? p.previewTags : [...p.tags, ...(p.skills || [])];
  const skills = skillList.map((t) => `<span class="tag">${esc(t)}</span>`).join("");

  // 我的开发工作：体现开发思路与落地能力
  const dev = (p.dev && p.dev.length)
    ? `<div class="preview-dev"><h4>我的开发工作</h4><ul>${p.dev.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>`
    : "";

  openModal("", `<div class="project-preview">
    <div class="preview-left">
      <div class="preview-media"><img src="${esc(artForProject(p))}" alt="${esc(p.title)}" loading="lazy"></div>
      <div class="modal-meta">${meta}</div>
      <div class="preview-actions">${detail}<div class="preview-secondary">${links}</div></div>
    </div>
    <div class="preview-right">
      <h3 class="preview-title">${esc(p.title)}</h3>
      <p class="preview-hook">${esc(p.hook || p.summary)}</p>
      ${ratingStars(p.challenge, "挑战指数", "preview-rating")}
      ${dev}
      <div class="preview-skills"><h4>技术与能力</h4><div class="tags">${skills}</div></div>
    </div>
  </div>`, "modal-project");
}

// 单行荣誉（首页与荣誉页共用）
// 按类型返回线性图标（无外部依赖）
function honorIcon(type) {
  const icons = {
    "体育表演": '<circle cx="12" cy="14" r="5"/><path d="M8 9 6 3m10 6 2-6M9 3h6"/>',
    "证书": '<rect x="5" y="3" width="14" height="16" rx="2"/><path d="M8 8h8M8 12h5"/><circle cx="15" cy="16" r="2"/>',
    "学科竞赛": '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5A2.5 2.5 0 0 1 20 21.5V5.5Z"/>',
    "专业竞赛": '<path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3m10-4h3v1a3 3 0 0 1-3 3"/><path d="M10 14h4m-2 0v3m-3 3h6"/>',
    "荣誉": '<path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.2l5.9-.9L12 3Z"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[type] || icons["荣誉"]}</svg>`;
}

function honorRow(h) {
  const badge = /第一名|最速|一等奖/.test(h.result) ? "gold" : /第三名/.test(h.result) ? "silver" : /优秀|三等|优胜/.test(h.result) ? "bronze" : /认证|培训|通过/.test(h.result) ? "cert" : "muted";
  const national = h.level === "国家级" && !/未获奖/.test(h.result) ? " is-national" : "";
  const proofHref = h.proof ? 'href="' + esc(h.proof) + '" target="_blank" rel="noopener"' : 'href="#" data-link-empty data-label="证明"';
  const proof = h.proof !== undefined ? '<a class="honor-proof" ' + proofHref + '>证明 ↗</a>' : "";
  return `<div class="honor-row${national}"><span class="honor-icon">${honorIcon(h.type)}</span><div class="honor-main"><h3>${esc(h.title)}<span class="honor-badge ${badge}">${esc(h.result)}</span></h3><p>${esc(h.level)} · ${esc(h.roleType)} · ${esc(h.type)}</p></div><time class="honor-date">${esc(h.date)}</time><div class="honor-actions">${proof}<button class="detail" data-honor="${esc(h.id)}">详情 →</button></div></div>`;
}

// 首页简历预览图：统一用精致 A4 简历图，保持视觉一致
function resumePreview(r) {
  return r.image || "images/resume-a4.svg";
}

// 首页：精选项目、最近荣誉、简历预览
function renderHome() {
  // 首页精选固定展示前 3 个，保证一行排列（其余项目在「项目集」页完整呈现）
  document.getElementById("featuredProjects").innerHTML =
    PORTFOLIO_DATA.projects.filter(p => p.featured).slice(0, 3).map(projectCard).join("");

  // 首页只放获奖项：国家级 > 企业级认证 > 校级 > 院赛，同级按时间新→旧
  const honorRank = (h) => /未获奖/.test(h.result) ? -1 : h.level === "国家级" ? 4 : h.level === "企业级" ? 3 : h.level === "校级" ? 2 : h.level === "院赛" ? 1 : 0;
  const won = PORTFOLIO_DATA.honors.filter((h) => honorRank(h) > 0)
    .sort((a, b) => honorRank(b) - honorRank(a) || b.date.localeCompare(a.date));

  // 荣誉概览统计（从数据自动计算，避免写死）
  const total = PORTFOLIO_DATA.honors.length;
  const national = PORTFOLIO_DATA.honors.filter(h => h.level === "国家级" && !/未获奖/.test(h.result)).length;
  const stats = [
    { n: total, label: "项经历", cls: "" },
    { n: won.length, label: "项获奖", cls: "" },
    { n: national, label: "项国家级", cls: "hi" },
  ];
  document.getElementById("homeHonorStats").innerHTML = stats.map(s =>
    `<div class="honor-stat ${s.cls}"><strong>${s.n}</strong><span>${s.label}</span></div>`).join("");

  document.getElementById("homeHonors").innerHTML = won.slice(0, 4).map(honorRow).join("");
  const note = document.getElementById("homeHonorNote");
  if (note) note.textContent = "从学科竞赛到专业认证，在一次次实践中拓宽能力的边界。";

  // 首页简历预览用精致的真实感 A4 图（比通用 SVG 更贴近成品）
  document.getElementById("homeResumeImage").src = "images/resume-a4.svg";

  document.getElementById("homeResumeTimeline").innerHTML =
    PORTFOLIO_DATA.resumes.map(r => `<button class="resume-version ${r.latest ? "active" : ""}" data-resume="${esc(r.id)}"><strong>${esc(r.label)}</strong>${r.latest ? '<span class="latest">最新</span>' : ""}<small>${esc(r.intro)}</small></button>`).join("");

  // 首页简历区：成绩查询快捷入口（点击跳到简历页的成绩卡）
  const certMini = document.getElementById("homeCertMini");
  if (certMini) {
    const certs = PORTFOLIO_DATA.certificates || [];
    certMini.innerHTML = certs.length
      ? `<span class="hm-label">成绩查询</span>` + certs.map(c =>
          `<button class="hm-cert" data-go="resume" title="${esc(c.label)}"><span class="hm-dot"></span>${esc(c.label.replace("查看",""))}</button>`).join("")
      : "";
  }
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

  // 先按分类和关键词过滤，再按挑战指数（星级）从高到低排序
  // 现代 JS 的 sort 是稳定排序，同星级项目保持数据里的原有顺序
  const list = PORTFOLIO_DATA.projects.filter(p =>
    (activeFilter === "全部" || p.category === activeFilter) &&
    [p.title, p.summary, p.category, ...p.tags].join(" ").toLowerCase().includes(q)
  ).sort((a, b) => (b.challenge || 0) - (a.challenge || 0));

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

  // 关键：清除 grid 容器上所有残留动画。
  // 淡出动画用了 fill:"forwards"，结束后容器会永久停在 opacity:.32，
  // 若不清除，新卡片即使入场到 opacity:1 也会被父容器的半透明蒙成灰色。
  grid.getAnimations().forEach(a => a.cancel());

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

// 切换简历版本：完整简历成为主体（PDF 整份内嵌 / 无 PDF 显示完整 A4 占位）
function setResume(id) {
  const r = PORTFOLIO_DATA.resumes.find(x => x.id === id);
  if (!r) return;
  selectedResume = id;

  // 主体查看器：有 PDF 就整份内嵌，否则显示完整 A4 占位图
  const viewer = document.getElementById("cvViewer");
  if (r.pdf) {
    viewer.innerHTML = `<iframe class="cv-pdf" src="${esc(r.pdf)}" title="${esc(r.label)} 完整简历"></iframe>`;
  } else {
    const cover = r.image || "images/resume-a4.svg";
    viewer.innerHTML = `<img class="cv-a4" src="${esc(cover)}" alt="${esc(r.label)} 完整简历预览">`;
  }

  document.getElementById("resumeState").textContent =
    r.pdf ? "正在展示：" + r.label + "（完整版）" : "当前：" + r.label + "（占位预览，待上传 PDF）";

  // 新窗口打开按钮：有 PDF 时可用且指向真实文件
  const openBtn = document.getElementById("resumeOpen");
  if (openBtn) {
    if (r.pdf) {
      openBtn.disabled = false;
      openBtn.dataset.href = r.pdf;
    } else {
      openBtn.disabled = true;
      openBtn.dataset.href = "";
    }
  }

  // 版本卡片
  document.getElementById("resumeTimeline").innerHTML =
    PORTFOLIO_DATA.resumes.map(x => `<button class="cv-version ${x.id === id ? "active" : ""}" data-resume="${esc(x.id)}"><span class="cv-v-top"><strong>${esc(x.label)}</strong>${x.latest ? '<span class="latest">最新</span>' : ""}</span><span class="cv-v-intro">${esc(x.intro)}</span></button>`).join("");
}

// 简历页顶部：成绩证书入口（点击弹出完整大图）
function renderCertificates() {
  const wrap = document.getElementById("certStrip");
  if (!wrap) return;
  const list = PORTFOLIO_DATA.certificates || [];
  if (!list.length) { wrap.hidden = true; return; }
  wrap.innerHTML = list.map(c => `<button type="button" class="cert-card" data-cert="${esc(c.id)}" aria-label="查看大图：${esc(c.label)}"><span class="cert-icon">▤</span><span class="cert-text"><strong>${esc(c.label)}</strong><small>${esc(c.sub)}</small></span><span class="cert-arrow">↗</span></button>`).join("");
}

// 关于页：联系方式列表
function renderContact() {
  document.getElementById("contactList").innerHTML =
    PORTFOLIO_DATA.contact.map(c => `<div class="contact-line"><span>${esc(c.label)}</span>${c.href ? `<a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.value)}</a>` : `<span>${esc(c.value)}</span>`}</div>`).join("");
}

