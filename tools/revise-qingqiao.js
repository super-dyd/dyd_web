/* 青桥：问题只保留第一个；绿色挑战指数改为“难度”单格；黄色星级改为 3 / 1 星。
   运行：node tools/revise-qingqiao.js */
const fs = require("fs");

// ---------- 1. challenge 区只保留第一个问题 ----------
const f = "projects/qingqiao/index.html";
let h = fs.readFileSync(f, "utf8");
const start = h.indexOf('<section class="case-section" id="challenge">');
const end = h.indexOf("</section>", start) + "</section>".length;
if (start < 0 || end <= 0) throw new Error("未找到 challenge 区");

const problem = "用户发出消息后，对方往往要刷新页面才能看到。原因是消息走的是普通 HTTP 请求，前端只能定时轮询或手动刷新去拉取，服务端无法主动通知；轮询间隔越长越延迟，间隔越短越浪费请求。";
const fix = "把会话改成 WebSocket 长连接：双方连上后，服务端收到消息立即推送，前端增量渲染到当前会话；断线自动重连，弱网恢复后补齐消息。消息从「刷新才见」变成「即发即达」。";

const section = `<section class="case-section" id="challenge">
        <div class="reveal-group">
          <h2 class="reveal" data-toc="问题与解决"><span class="num">04</span>问题与解决</h2>
          <div class="issue-list">
            <div class="issue reveal">
              <div class="issue-head">
                <h3>对话消息不实时</h3>
                <span class="ch-level" aria-label="难度 3 / 5"><span class="ch-label">难度</span><b class="ch-num">3</b></span>
              </div>
              <div class="issue-body">
                <div class="issue-part issue-problem">
                  <span class="issue-tag">问题 &amp; 原因</span>
                  <span class="issue-key">HTTP 轮询</span>
                  <p>${problem}</p>
                </div>
                <div class="issue-part issue-fix">
                  <span class="issue-tag">解决</span>
                  <span class="issue-key">WebSocket</span>
                  <p>${fix}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;

h = h.slice(0, start) + section + h.slice(end);
fs.writeFileSync(f, h, "utf8");

// ---------- 2. 数据里的 challenge 值 ----------
let d = fs.readFileSync("js/data.js", "utf8");
const vals = { qingqiao: 3, xinghuan: 1, microgrid: 1, "virtual-lab": 1, "edge-ai": 1 };
for (const [id, v] of Object.entries(vals)) {
  const re = new RegExp('(id: "' + id + '",\\s*challenge: )([0-9.]+)(,)');
  d = d.replace(re, "$1" + v + "$3");
}
fs.writeFileSync("js/data.js", d, "utf8");

// ---------- 3. 详情页静态星级 ----------
for (const [id, v] of Object.entries(vals)) {
  const pf = `projects/${id}/index.html`;
  let s = fs.readFileSync(pf, "utf8");
  const pct = Math.round((v / 5) * 100);
  s = s.replace(/--rating:[0-9.]+%/, `--rating:${pct}%`);
  s = s.replace(/aria-label="挑战指数 [0-9.]+ \/ 5"/, `aria-label="挑战指数 ${v.toFixed(1)} / 5"`);
  s = s.replace(/<span class="rating-value">[0-9.]+<\/span>/, `<span class="rating-value">${v.toFixed(1)}</span>`);
  fs.writeFileSync(pf, s, "utf8");
}

// ---------- 4. 难度单格样式 ----------
let c = fs.readFileSync("css/issue.css", "utf8");
if (!c.includes(".ch-num")) {
  c += `

/* 难度：单个格子（替代原来的绿色横条） */
.ch-level {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 99px;
  background: linear-gradient(120deg, #e6f8f0, #d5f0e4);
  border: 1px solid rgba(30, 120, 100, .14);
  color: #1f7a65;
  font-size: 10.5px;
  font-weight: 800
}
.ch-level .ch-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .6px;
  color: #4f7a6d;
  margin-right: 0
}
.ch-level .ch-num {
  font-size: 12.5px;
  font-weight: 800;
  color: #0f7d64;
  font-variant-numeric: tabular-nums
}
body.dark .ch-level {
  background: linear-gradient(120deg, #123028, #0f2a24);
  border-color: rgba(145, 220, 195, .2)
}
body.dark .ch-level .ch-label { color: #8fbfae }
body.dark .ch-level .ch-num { color: #b8ead8 }
`;
  fs.writeFileSync("css/issue.css", c, "utf8");
}

console.log("已更新：问题 1 个 / 难度 3 / 星级 3 与 1");