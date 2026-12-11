/* 给数据添加 challenge，并给 5 个详情页插入静态挑战指数。
   运行：node tools/add-challenge.js */
const fs = require("fs");

const vals = {
  qingqiao: 4.5,
  xinghuan: 4.0,
  microgrid: 3.5,
  "virtual-lab": 3.0,
  "edge-ai": 3.0,
};

const stars = "<i></i><i></i><i></i><i></i><i></i>";
const round2 = (n) => Math.round(n * 100) / 100;

function ratingHTML(v) {
  const pct = round2((v / 5) * 100);
  return `<div class="rating detail-rating" aria-label="挑战指数 ${v.toFixed(1)} / 5"><span class="rating-label">挑战指数</span><span class="rating-stars" style="--rating:${pct}%" aria-hidden="true"><span class="rating-base">${stars}</span><span class="rating-fill">${stars}</span></span><span class="rating-value">${v.toFixed(1)}</span></div>`;
}

// 1) 数据文件
let data = fs.readFileSync("js/data.js", "utf8");
for (const [id, v] of Object.entries(vals)) {
  const anchor = `      id: "${id}",`;
  if (!data.includes(anchor)) {
    console.log("data 未找到:", id);
    continue;
  }
  if (data.includes(`      challenge: ${v},`)) {
    console.log("challenge 已存在:", id);
    continue;
  }
  data = data.replace(anchor, anchor + `\n      challenge: ${v},`);
}
fs.writeFileSync("js/data.js", data, "utf8");

// 2) 详情页
for (const [id, v] of Object.entries(vals)) {
  const f = `projects/${id}/index.html`;
  let s = fs.readFileSync(f, "utf8");
  if (s.includes('class="rating detail-rating"')) {
    console.log("详情页 rating 已存在:", id);
    continue;
  }
  const anchor = '    <img class="detail-cover"';
  if (!s.includes(anchor)) {
    console.log("详情页未找到封面:", id);
    continue;
  }
  s = s.replace(anchor, "    " + ratingHTML(v) + "\n" + anchor);
  fs.writeFileSync(f, s, "utf8");
  console.log("详情页已加:", id);
}

console.log("挑战指数已写入数据与详情页");