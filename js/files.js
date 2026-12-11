/* ==========================================================
   files.js — 「附件资料」区块的预览交互
   点击「预览」按钮：首次点击才给 iframe 设置 src（懒加载），
   展开内嵌预览，按钮文字切换为「收起」；再次点击收起并清空 src。
   下载按钮是原生 <a download>，无需 JS。
   ========================================================== */
(function () {
  "use strict";

  function init() {
    document.querySelectorAll(".file-btn--view").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".file-item");
        if (!item) return;
        var viewer = item.querySelector(".file-viewer");
        var iframe = viewer ? viewer.querySelector("iframe") : null;
        if (!viewer || !iframe) return;

        var isOpen = !viewer.hidden;
        if (isOpen) {
          viewer.hidden = true;
          iframe.removeAttribute("src"); // 停止加载，省资源
          btn.textContent = "预览";
        } else {
          if (!iframe.getAttribute("src")) {
            iframe.src = btn.getAttribute("data-view") || "";
          }
          viewer.hidden = false;
          btn.textContent = "收起";
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
