/* 验证挑战指数星级：百分比宽度与数值是否正确（含半星/边界）。
   运行：node tools/verify-rating.js */
const fs = require("fs");

const src = fs.readFileSync("js/core.js", "utf8");
const start = src.indexOf("function ratingStars");
const end = src.indexOf("\n}", start) + 2;
if (start < 0 || end <= 2) throw new Error("未找到 ratingStars");

const code = src.slice(start, end);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ratingStars = new Function("esc", code + "\nreturn ratingStars;")(esc);

function check(value, expectedPct, expectedText) {
  const html = ratingStars(value);
  const m = html.match(/--rating:([\d.]+)%/);
  const pct = m ? parseFloat(m[1]) : NaN;
  const ok = Math.abs(pct - expectedPct) < 0.01 && html.includes(`>${expectedText}<`);
  console.log(`${ok ? "✔" : "✘"} ${value} → ${pct}% (期望 ${expectedPct}%) / ${expectedText}`);
  return ok;
}

let ok = true;
ok = check(4.5, 90, "4.5") && ok;   // 半星：卡在第 5 颗中间
ok = check(0.5, 10, "0.5") && ok;
ok = check(5, 100, "5.0") && ok;
ok = check(0, 0, "0.0") && ok;      // 边界
ok = check(6, 100, "5.0") && ok;    // 超上限收敛到 5
ok = check(-1, 0, "0.0") && ok;     // 超下限收敛到 0

console.log(ok ? "星级组件验证通过" : "存在问题");
process.exit(ok ? 0 : 1);