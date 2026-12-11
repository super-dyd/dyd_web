/* ==========================================================
   reveal.js — 滚动入场动效（IntersectionObserver，无第三方依赖）
   自动扫描 .reveal 元素，进入视口后淡入上移，只触发一次。
   特性：
     - 只触发一次：入场后 unobserve，滚回上方不再重播
     - 级联 stagger：.reveal-group 内兄弟元素按 80ms 间隔入场
     - 尊重 prefers-reduced-motion：直接显示，不播动画
     - 健壮兜底：无 IntersectionObserver 时直接显示；
       已在视口内却未触发的元素，超时后强制显现
   ========================================================== */
(function () {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 显现元素，并在过渡结束后清理 delay 与 will-change，避免影响后续 hover
  function show(el) {
    if (el.classList.contains("is-visible")) return;
    el.classList.add("is-visible");
    window.setTimeout(function () {
      el.style.transitionDelay = "";
      el.style.willChange = "";
    }, 800);
  }

  // 级联：同一 .reveal-group 内直接子 .reveal 按顺序加延迟
  function applyStagger() {
    document.querySelectorAll(".reveal-group").forEach(function (group) {
      let i = 0;
      Array.prototype.forEach.call(group.children, function (child) {
        if (child.classList.contains("reveal")) {
          const custom = child.getAttribute("data-reveal-delay");
          child.style.transitionDelay = custom != null ? custom + "ms" : i * 80 + "ms";
          i += 1;
        }
      });
    });
  }

  function init() {
    applyStagger();

    // 减少动态：所有元素直接显示
    if (reduce) {
      document.querySelectorAll(".reveal").forEach(show);
      return;
    }

    // 无 IO 环境：直接显示，绝不永久隐藏
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });

    // 保险：已在视口内却因异常未触发的元素，超时后强制显现
    window.setTimeout(function () {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (r.top < vh && r.bottom > 0) show(el);
      });
    }, 1200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
