/* ==========================================================
   5. 渲染函数
   ========================================================== */

// 单张项目卡片（列表用）
function projectCard(p) {
  return `<article class="project-card" data-project="${esc(p.id)}" tabindex="0" role="button" aria-label="查看项目：${esc(p.title)}"><img class="project-image" src="${esc(artForProject(p))}" alt="${esc(p.title)}" loading="lazy"><div class="project-content"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="tags">${p.tags.map((t, i) => `<span class="tag ${i === 1 ? "blue" : ""}">${esc(t)}</span>`).join("")}</div><div class="project-bottom"><span>${esc(p.meta)} · ${esc(p.year)}</span><span class="project-link">查看项目 →</span></div></div></article>`;
}

// 项目预览浮层：只做结论展示，不滚动；完整内容在项目独立详情页
function openProjectModal(p) {
  // 次按钮：在线体验 / 查看源码等外链，统一用描边样式
  const links = (PROJECT_LINKS[p.id] || []).map((l) =>
    l.url
      ? `<a class="secondary-btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`
      : `<a class="secondary-btn" href="#" data-link-empty>${esc(l.label)}</a>`
  ).join("");

  // 主按钮：跳转到独立详情页
  const detail = `<a class="primary-btn" href="${esc("projects/" + p.id + "/index.html")}">查看项目详情 →</a>`;

  // 基础信息：分类 / 年份 / 项目类型（放在左图下方）
  const meta = [p.category, p.year, p.meta].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join("");

  // 技术与能力：技术栈 + 能力标签
  const skills = [...p.tags, ...(p.skills || [])].map((t) => `<span class="tag">${esc(t)}</span>`).join("");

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
      ${dev}
      <div class="preview-skills"><h4>技术与能力</h4><div class="tags">${skills}</div></div>
    </div>
  </div>`, "modal-project");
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

