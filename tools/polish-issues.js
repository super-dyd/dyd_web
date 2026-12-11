/* 升级「问题与解决」：原因/解决上方加关键词高亮，浅色高级渐变 + 动效。
   运行：node tools/polish-issues.js */
const fs = require("fs");

// ---------- 1. 重写 HTML ----------
const file = "projects/qingqiao/index.html";
let h = fs.readFileSync(file, "utf8");

const start = h.indexOf('<section class="case-section" id="challenge">');
const end = h.indexOf("</section>", start) + "</section>".length;
if (start < 0 || end <= 0) throw new Error("未找到 challenge 区");

function issue(title, stars, problemKey, problemText, fixKey, fixText) {
  const on = "<i class=\"on\"></i>";
  const off = "<i></i>";
  let starHtml = "";
  for (let i = 1; i <= 5; i++) starHtml += i <= stars ? on : off;
  return `            <div class="issue reveal">
              <div class="issue-head">
                <h3>${title}</h3>
                <span class="ch-level" aria-label="挑战指数 ${stars} 级"><span class="ch-label">挑战指数</span>${starHtml}</span>
              </div>
              <div class="issue-body">
                <div class="issue-part issue-problem">
                  <span class="issue-tag">问题 &amp; 原因</span>
                  <span class="issue-key">${problemKey}</span>
                  <p>${problemText}</p>
                </div>
                <div class="issue-part issue-fix">
                  <span class="issue-tag">解决</span>
                  <span class="issue-key">${fixKey}</span>
                  <p>${fixText}</p>
                </div>
              </div>
            </div>`;
}

const section = `<section class="case-section" id="challenge">
        <div class="reveal-group">
          <h2 class="reveal" data-toc="问题与解决"><span class="num">04</span>问题与解决</h2>
          <div class="issue-list">
${issue(
  "对话消息不实时",
  3,
  "HTTP 轮询",
  "用户发出消息后，对方往往要刷新页面才能看到。原因是消息走的是普通 HTTP 请求，前端只能定时轮询或手动刷新去拉取，服务端无法主动通知；轮询间隔越长越延迟，间隔越短越浪费请求。",
  "WebSocket",
  "把会话改成 WebSocket 长连接：双方连上后，服务端收到消息立即推送，前端增量渲染到当前会话；断线自动重连，弱网恢复后补齐消息。消息从「刷新才见」变成「即发即达」。"
)}
${issue(
  "同一 Slot 被重复预约",
  4,
  "竞态窗口",
  "两个用户同时点「预约」，都成功了，同一个时段被卖出两次。原因是「检查是否可预约」和「写入预约」是两步，中间存在竞态窗口：两个请求都读到了「可预约」，再先后写入。",
  "乐观锁 + 版本号",
  "用乐观锁 + 版本号：Slot 带 version 字段，更新时附加「version 等于当前值」的条件；一旦影响行数为 0，说明被并发抢占，接口返回冲突并提示刷新。相比悲观锁，不会长时间持锁，更适合预约这种读多写少的场景。"
)}
${issue(
  "迁移 openGauss 出现兼容问题",
  3,
  "数据库方言",
  "从常规数据库迁到 openGauss 后，分页、自增主键等写法开始报错。原因是业务代码直接写原生 SQL，与具体数据库的方言、驱动强耦合，一换数据源就要到处改。",
  "数据访问层",
  "把数据库访问收敛到统一的数据访问层，用可替换的方言适配隔离差异；对分页、自增等高频操作做封装，业务代码不直接写原生 SQL。后续再换数据源，改动面被限制在一处。"
)}
${issue(
  "依赖在鲲鹏 ARM 环境跑不起来",
  2,
  "x86 预编译",
  "部署到鲲鹏服务器后，部分依赖安装失败或运行报错。原因是不少生态包默认只提供 x86 预编译产物，在 ARM 架构上没有对应版本，直接安装自然失败。",
  "源码编译",
  "整理「依赖清单 + 构建步骤」，把环境差异显式化；对没有 ARM 预编译产物的依赖，改用源码编译或寻找替代方案，逐项验证兼容性，最终让服务在鲲鹏环境稳定运行。"
)}
          </div>
        </div>
      </section>`;

h = h.slice(0, start) + section + h.slice(end);
fs.writeFileSync(file, h, "utf8");

// ---------- 2. 替换样式 ----------
let c = fs.readFileSync("css/detail.css", "utf8");
const marker = "/* ==========================================================\n   问题与解决";
let i = c.indexOf(marker);
if (i < 0) i = c.indexOf(".issue-list {");
if (i < 0) throw new Error("未找到问题样式段");

const css = `/* ==========================================================
   问题与解决：浅色高级渐变 + 关键词高亮 + 动效
   ========================================================== */
.issue-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 18px
}

.issue {
  border: 1px solid rgba(30, 120, 100, .1);
  border-radius: 18px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fbfa 100%);
  padding: 20px 22px;
  box-shadow: 0 12px 30px -20px rgba(22, 105, 84, .2);
  transition: transform .3s cubic-bezier(.2, .75, .25, 1), box-shadow .3s;
  animation: issueIn .6s cubic-bezier(.2, .75, .25, 1) both
}

.issue:nth-child(2) { animation-delay: .07s }
.issue:nth-child(3) { animation-delay: .14s }
.issue:nth-child(4) { animation-delay: .21s }

.issue:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 44px -24px rgba(22, 105, 84, .3)
}

@keyframes issueIn {
  from { opacity: 0; transform: translateY(10px) }
  to { opacity: 1; transform: none }
}

.issue-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px
}

.issue-head h3 {
  font-size: 16.5px;
  font-weight: 800;
  letter-spacing: -.2px;
  margin: 0
}

.issue-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px
}

.issue-part {
  position: relative;
  padding: 16px 17px 17px;
  border-radius: 14px;
  border: 1px solid;
  overflow: hidden
}

.issue-problem {
  background: linear-gradient(160deg, #fbf8f5 0%, #f5efe9 100%);
  border-color: #ece1d6
}

.issue-fix {
  background: linear-gradient(160deg, #f5fbf8 0%, #ebf5ef 100%);
  border-color: #d9eae1
}

.issue-tag {
  display: inline-block;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: .8px;
  padding: 3px 8px;
  border-radius: 99px;
  margin-bottom: 10px;
  color: #8b7565;
  background: #f1e7de
}

.issue-fix .issue-tag {
  color: #4f7a6d;
  background: #e2f0ea
}

/* 关键词：低饱和渐变文字 + 极缓流光 */
.issue-key {
  display: block;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -.2px;
  margin: 0 0 10px;
  background: linear-gradient(100deg, #3d3732, #86746a, #3d3732);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: keyFlow 8s linear infinite
}

.issue-fix .issue-key {
  background: linear-gradient(100deg, #1f5b4b, #379a7c, #1f5b4b);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent
}

@keyframes keyFlow {
  to { background-position: 200% center }
}

.issue-part p {
  font-size: 13px;
  line-height: 1.9;
  color: #5d746d;
  margin: 0
}

.issue-fix p {
  color: #46695f
}

/* 暗色 */
body.dark .issue {
  background: linear-gradient(180deg, #122e2a, #0f2622);
  border-color: rgba(145, 220, 195, .12)
}

body.dark .issue-problem {
  background: linear-gradient(160deg, #241f1b, #211c18);
  border-color: #3a2f28
}

body.dark .issue-fix {
  background: linear-gradient(160deg, #112a25, #0e241f);
  border-color: #23463d
}

body.dark .issue-part p {
  color: #a2c2b8
}

body.dark .issue-problem .issue-tag {
  color: #c0a793;
  background: #33281f
}

body.dark .issue-fix .issue-tag {
  color: #9bd0bd;
  background: #1d3d34
}

body.dark .issue-problem .issue-key {
  background: linear-gradient(100deg, #d8c8bc, #a58873, #d8c8bc);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent
}

body.dark .issue-fix .issue-key {
  background: linear-gradient(100deg, #9bd0bd, #5fb79b, #9bd0bd);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent
}

@media (max-width: 700px) {
  .issue-body { grid-template-columns: 1fr }
}

@media (prefers-reduced-motion: reduce) {
  .issue, .issue-key { animation: none !important }
  .issue { transition: none !important }
}
`;

c = c.slice(0, i) + css;
fs.writeFileSync("css/detail.css", c, "utf8");

console.log("问题与解决已升级：关键词高亮 + 浅色渐变 + 动效");