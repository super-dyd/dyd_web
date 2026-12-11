/* ==========================================================
   toc.js — 详情页悬浮目录（Table of Contents）
   扫描 .case-section[id]，取其中 h2 的文字作为目录条目：
     - 点击锚点平滑跳转（尊重 prefers-reduced-motion）
     - 「底部触发」切换：当视口下方（底部往上 LINE_FROM_BOTTOM）
       滚动到某个章节标题时，就高亮该章节。
       标题一进入视口下方区域即切换，最后一个（以及倒数第二个）
       章节再短也切得到，不需要往页面底部补大量空白。
     - 滚到底部时兜底高亮最后一项，任何内容/视口尺寸都稳定。
   页面需预留 <nav class="toc" id="toc" aria-label="目录"></nav>
   ========================================================== */
(function () {
  "use strict";

  // 触发线距离视口底部的距离（px）：
  // 视口底部往上一小段，标题进入这片「下方触发区」就切换。
  var LINE_FROM_BOTTOM = 160;

  function init() {
    var nav = document.getElementById("toc");
    if (!nav) return;

    var sections = Array.prototype.slice.call(
      document.querySelectorAll(".case-section[id]")
    );
    var headings = sections.map(function (sec) {
      var h = sec.querySelector("h2");
      return {
        id: sec.id,
        el: sec,
        text: (h && h.getAttribute("data-toc")) || (h ? h.textContent : sec.id)
      };
    });
    if (headings.length < 2) {
      nav.remove();
      return;
    }

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var list = document.createElement("ol");

    headings.forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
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

    var links = Array.prototype.slice.call(list.querySelectorAll("a"));
    var tops = headings.map(function () { return 0; });

    function refreshTops() {
      headings.forEach(function (h, i) {
        tops[i] = h.el.getBoundingClientRect().top + window.scrollY;
      });
    }

    function setActive(id) {
      headings.forEach(function (h, i) {
        links[i].classList.toggle("active", h.id === id);
      });
    }

    function update() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      // 触发线：视口底部往上 LINE_FROM_BOTTOM 处
      var line = window.scrollY + vh - LINE_FROM_BOTTOM;
      var current = 0;
      for (var i = 0; i < tops.length; i++) {
        if (tops[i] <= line) current = i;
      }
      // 兜底：滚到底部时，最后一项必然高亮
      var maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      if (window.scrollY >= maxScroll - 2) current = tops.length - 1;

      setActive(headings[current].id);
    }

    refreshTops();
    // 字体/图片加载、resize 后布局会变，多次刷新保证准确
    window.addEventListener("resize", refreshTops);
    window.addEventListener("load", refreshTops);
    window.setTimeout(refreshTops, 1200);

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        update();
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
