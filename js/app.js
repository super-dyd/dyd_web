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

// 打开浮层（className 用于区分预览浮层样式）
function openModal(title, html, className = "") {
  const modal = document.querySelector("#modalBackdrop .modal");
  if (modal) modal.className = "modal" + (className ? " " + className : "");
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
    const label = emptyLink.dataset.label || "";
    toast(/源码|代码/.test(label) ? "源码暂未提供" : "该链接待补充，替换为真实地址后即可跳转。");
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
    if (p) {
      if (p.locked) toast("暂未开放");
      else openProjectModal(p);
    }
    return;
  }

  // 点荣誉详情
  const honor = e.target.closest("[data-honor]");
  if (honor) {
    const h = PORTFOLIO_DATA.honors.find(x => x.id === honor.dataset.honor);
    if (h) {
      openModal(h.title, `<div class="honor-detail"><div class="honor-detail-meta"><span>${esc(h.level)}</span><span>${esc(h.roleType)}</span><span>${esc(h.type)}</span><span>${esc(h.result)}</span></div><section class="hd-block"><h4>简介</h4><p>${esc(h.description)}</p></section><section class="hd-block"><h4>能力锻炼</h4><p>${esc(h.growth)}</p></section><section class="hd-block"><h4>不足与复盘</h4><p>${esc(h.reflection)}</p></section>${h.image ? `<img class="modal-media" src="${esc(h.image)}" alt="证书图片">` : ""}</div>`);
    }
    return;
  }

  // 成绩证书：点击查看完整大图
  const cert = e.target.closest("[data-cert]");
  if (cert) {
    const c = (PORTFOLIO_DATA.certificates || []).find(x => x.id === cert.dataset.cert);
    if (c) {
      openModal("", `<div class="cert-view"><img src="${esc(c.image)}" alt="${esc(c.alt)}"></div>`, "modal-cert");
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
  toast("深浅主题切换暂未实现");
});

// 顶部下载按钮：先切到简历视图再下载
document.getElementById("headerDownload").addEventListener("click", () => {
  showView("resume");
  fileDownload();
});

// 简历区下载按钮
document.getElementById("resumeDownload").addEventListener("click", fileDownload);

// 简历区「新窗口打开」按钮：在新标签完整查看 PDF
document.getElementById("resumeOpen").addEventListener("click", () => {
  const href = document.getElementById("resumeOpen").dataset.href;
  if (!href) {
    toast("请先放入真实 PDF 简历。");
    return;
  }
  window.open(href, "_blank", "noopener");
});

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
renderCertificates();
renderContact();

// 支持 index.html#projects 这类链接直接定位到对应视图（详情页“返回作品集”会用到）
const initialView = (location.hash || "").slice(1);
if (initialView && document.getElementById("view-" + initialView)) showView(initialView);