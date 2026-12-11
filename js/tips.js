/* 详情页轻提示：点击带 data-tip 的元素时，在底部显示提示文字 */
(function () {
  function show(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(show.timer);
    show.timer = setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-tip]");
    if (!el) return;
    e.preventDefault();
    show(el.getAttribute("data-tip") || "暂未提供");
  });
})();