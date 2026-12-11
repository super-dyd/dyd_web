/* 把「难点攻克」改写为「问题与解决」：每个问题用「问题&原因 / 解决」两栏呈现。
   运行：node tools/rewrite-issues.js */
const fs = require("fs");

const file = "projects/qingqiao/index.html";
let h = fs.readFileSync(file, "utf8");

const start = h.indexOf('<section class="case-section" id="challenge">');
const end = h.indexOf("</section>", start) + "</section>".length;
if (start < 0 || end <= 0) throw new Error("未找到 challenge 区");

const section = `<section class="case-section" id="challenge">
        <div class="reveal-group">
          <h2 class="reveal" data-toc="问题与解决"><span class="num">04</span>问题与解决</h2>
          <div class="issue-list">
            <div class="issue reveal">
              <div class="issue-head">
                <h3>对话消息不实时</h3>
                <span class="ch-level" aria-label="挑战指数 3 级"><span class="ch-label">挑战指数</span><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></span>
              </div>
              <div class="issue-body">
                <div class="issue-part issue-problem">
                  <span class="issue-tag">问题 &amp; 原因</span>
                  <p>用户发出消息后，对方往往要刷新页面才能看到。原因是消息走的是普通 HTTP 请求，前端只能定时轮询或手动刷新去拉取，服务端无法主动通知；轮询间隔越长越延迟，间隔越短越浪费请求。</p>
                </div>
                <div class="issue-part issue-fix">
                  <span class="issue-tag">解决</span>
                  <p>把会话改成 WebSocket 长连接：双方连上后，服务端收到消息立即推送，前端增量渲染到当前会话；断线自动重连，弱网恢复后补齐消息。消息从「刷新才见」变成「即发即达」。</p>
                </div>
              </div>
            </div>

            <div class="issue reveal">
              <div class="issue-head">
                <h3>同一 Slot 被重复预约</h3>
                <span class="ch-level" aria-label="挑战指数 4 级"><span class="ch-label">挑战指数</span><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span>
              </div>
              <div class="issue-body">
                <div class="issue-part issue-problem">
                  <span class="issue-tag">问题 &amp; 原因</span>
                  <p>两个用户同时点「预约」，都成功了，同一个时段被卖出两次。原因是「检查是否可预约」和「写入预约」是两步，中间存在竞态窗口：两个请求都读到了「可预约」，再先后写入。</p>
                </div>
                <div class="issue-part issue-fix">
                  <span class="issue-tag">解决</span>
                  <p>用乐观锁 + 版本号：Slot 带 version 字段，更新时附加「version 等于当前值」的条件；一旦影响行数为 0，说明被并发抢占，接口返回冲突并提示刷新。相比悲观锁，不会长时间持锁，更适合预约这种读多写少的场景。</p>
                </div>
              </div>
            </div>

            <div class="issue reveal">
              <div class="issue-head">
                <h3>迁移 openGauss 出现兼容问题</h3>
                <span class="ch-level" aria-label="挑战指数 3 级"><span class="ch-label">挑战指数</span><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></span>
              </div>
              <div class="issue-body">
                <div class="issue-part issue-problem">
                  <span class="issue-tag">问题 &amp; 原因</span>
                  <p>从常规数据库迁到 openGauss 后，分页、自增主键等写法开始报错。原因是业务代码直接写原生 SQL，与具体数据库的方言、驱动强耦合，一换数据源就要到处改。</p>
                </div>
                <div class="issue-part issue-fix">
                  <span class="issue-tag">解决</span>
                  <p>把数据库访问收敛到统一的数据访问层，用可替换的方言适配隔离差异；对分页、自增等高频操作做封装，业务代码不直接写原生 SQL。后续再换数据源，改动面被限制在一处。</p>
                </div>
              </div>
            </div>

            <div class="issue reveal">
              <div class="issue-head">
                <h3>依赖在鲲鹏 ARM 环境跑不起来</h3>
                <span class="ch-level" aria-label="挑战指数 2 级"><span class="ch-label">挑战指数</span><i class="on"></i><i class="on"></i><i></i><i></i><i></i></span>
              </div>
              <div class="issue-body">
                <div class="issue-part issue-problem">
                  <span class="issue-tag">问题 &amp; 原因</span>
                  <p>部署到鲲鹏服务器后，部分依赖安装失败或运行报错。原因是不少生态包默认只提供 x86 预编译产物，在 ARM 架构上没有对应版本，直接安装自然失败。</p>
                </div>
                <div class="issue-part issue-fix">
                  <span class="issue-tag">解决</span>
                  <p>整理「依赖清单 + 构建步骤」，把环境差异显式化；对没有 ARM 预编译产物的依赖，改用源码编译或寻找替代方案，逐项验证兼容性，最终让服务在鲲鹏环境稳定运行。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;

h = h.slice(0, start) + section + h.slice(end);
fs.writeFileSync(file, h, "utf8");

// 追加样式（只加一次）
let c = fs.readFileSync("css/detail.css", "utf8");
if (!c.includes(".issue-body")) {
  c += `
/* ==========================================================
   问题与解决：问题&原因 / 解决 两栏对照
   ========================================================== */
.issue-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 18px
}
.issue {
  border: 1px solid var(--line);
  border-radius: 16px;
  background: rgba(255, 255, 255, .55);
  padding: 20px 22px;
  box-shadow: 0 10px 30px rgba(22, 105, 84, .05)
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
  font-size: 16px;
  font-weight: 800;
  margin: 0
}
.issue-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px
}
.issue-part {
  padding: 14px 16px;
  border-radius: 12px;
  background: #f7fbf9;
  border: 1px solid var(--line)
}
.issue-problem {
  background: linear-gradient(180deg, #fff8f4, #fdf1ea);
  border-color: #f3ddd0
}
.issue-fix {
  background: linear-gradient(180deg, #f1fcf7, #e8f8f0);
  border-color: #cfeadd
}
.issue-tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .6px;
  padding: 4px 9px;
  border-radius: 99px;
  margin-bottom: 8px
}
.issue-problem .issue-tag {
  color: #b4633c;
  background: #fde7dc
}
.issue-fix .issue-tag {
  color: #14806a;
  background: #dcf7ec
}
.issue-part p {
  font-size: 13px;
  line-height: 1.85;
  color: #55786f;
  margin: 0
}
.issue-fix p {
  color: #3d6b60
}
body.dark .issue {
  background: rgba(17, 50, 46, .5);
  border-color: rgba(145, 220, 195, .15)
}
body.dark .issue-part {
  background: #122e2a
}
body.dark .issue-problem {
  background: #2a201c
}
body.dark .issue-fix {
  background: #123028
}
body.dark .issue-part p {
  color: #a2c2b8
}
@media (max-width: 700px) {
  .issue-body {
    grid-template-columns: 1fr
  }
}
`;
  fs.writeFileSync("css/detail.css", c, "utf8");
}

console.log("问题与解决已写入，问题数：4");