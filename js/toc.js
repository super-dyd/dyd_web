/* ==========================================================
   toc.js — 详情页悬浮目录（Table of Contents）
   扫描 .case-section[id]，取其中 h2 的文字作为目录条目：
     - 点击锚点平滑跳转（尊重 prefers-reduced-motion）
     - 滚动时高亮当前所在章节
   页面需预留 <nav class="toc" id="toc" aria-label="目录"></nav>
   ========================================================== */
(function () {
  "use strict";

  function init() {
    const nav = document.getElementById("toc");
    if (!nav) return;

    const sections = Array.prototype.slice.call(
      document.querySelectorAll(".case-section[id]")
    );
    const headings = sections.map(function (sec) {
      const h = sec.querySelector("h2");
      return {
        id: sec.id,
        el: sec,
        text: (h && h.getAttribute("data-toc")) || (h ? h.textContent : sec.id)
      };
    });
    // 章节太少（不足 2 个）无需目录
    if (headings.length < 2) {
      nav.remove();
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const list = document.createElement("ol");

    headings.forEach(function (h) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.text;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        h.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", "#" + h.id);
      });
      li.appendChild(a);
      list.appendChild(li);
    });
    nav.appendChild(list);

    const links = Array.prototype.slice.call(list.querySelectorAll("a"));
    const tops = headings.map(function () { return 0; });

    function refreshTops() {
      headings.forEach(function (h, i) {
        tops[i] = h.el.getBoundingClientRect().top + window.scrollY;
      });
    }
    refreshTops();
    window.addEventListener("resize", refreshTops);

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        const y = window.scrollY + 140;
        let current = 0;
        tops.forEach(function (top, i) {
          if (top <= y) current = i;
        });
        links.forEach(function (a, i) {
          a.classList.toggle("active", i === current);
        });
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
