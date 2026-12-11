/* 更新「关于我」页面内容与样式
   运行：node tools/update-about.js */
const fs = require("fs");

let h = fs.readFileSync("index.html", "utf8");
const start = h.indexOf('<section class="view" id="view-about">');
const end = h.indexOf("</section>", start) + "</section>".length;
if (start < 0 || end <= 0) throw new Error("未找到关于我区块");

const about = `<section class="view" id="view-about">
  <div class="page-intro"><div class="eyebrow">ABOUT ME</div><h1>关于我</h1><p>保持好奇，持续实践。让技术不止于概念，而是成为可以运行、可以验证、可以产生价值的作品。</p></div>
  <div class="about-grid">
    <div class="about-card">
      <h3>杜易达 · 计算机科学与技术</h3>
      <p class="about-lead">深圳技术大学「华为鲲鹏班」2025 级本科生，河北高考 641 分，目前大二。绩点 4.18 / 4.5，专业排名第 1；线性代数满分，高等数学、离散数学、人工智能、C++ 均为 A+。</p>
      <div class="about-stats">
        <div><small>高考</small><strong>641</strong></div>
        <div><small>绩点</small><strong>4.18 / 4.5</strong></div>
        <div><small>专业排名</small><strong>第 1</strong></div>
      </div>
      <h3 class="about-sub">专业技能</h3>
      <div class="skill-groups">
        <div class="skill-group"><span>编程语言</span><p>熟练 C / C++、Python；数据结构与面向对象基础扎实。</p></div>
        <div class="skill-group"><span>工程协作</span><p>熟练使用 Git 进行版本控制与团队协同开发。</p></div>
        <div class="skill-group"><span>AI</span><p>机器学习、深度学习（PyTorch）、计算机视觉、大模型基础理论。</p></div>
        <div class="skill-group"><span>系统与容器</span><p>熟悉 Linux、华为 openEuler；了解 Docker、iSula 容器与操作系统基础原理。</p></div>
        <div class="skill-group"><span>数据库</span><p>熟悉 SQL / MySQL，了解华为 openGauss 的基础使用与运维。</p></div>
        <div class="skill-group"><span>鲲鹏架构</span><p>了解应用性能调优与 x86 → ARM 软件迁移。</p></div>
        <div class="skill-group"><span>Web / 嵌入式</span><p>了解 Web 前后端开发流程与 STM32 开发。</p></div>
      </div>
      <h3 class="about-sub">学生工作与社会实践</h3>
      <div class="skill-groups">
        <div class="skill-group"><span>学生工作</span><p>担任班级组织委员，责任心强，具备良好的沟通协调与团队组织能力。</p></div>
        <div class="skill-group"><span>社会实践</span><p>累计志愿服务 110+ 小时，做事踏实严谨，执行力强。</p></div>
        <div class="skill-group"><span>个人特质</span><p>学习能力突出，擅长快速自学新技术，愿意持续深耕计算机相关知识。</p></div>
      </div>
    </div>
    <div class="about-card">
      <h3>学业与课程</h3>
      <div class="course-list">
        <span>线性代数 · 满分</span><span>高等数学 · A+</span><span>离散数学 · A+</span><span>人工智能 · A+</span><span>C++ · A+</span>
      </div>
      <p class="about-contact-note">深圳技术大学 · 计算机科学与技术（华为鲲鹏班）· 2025 级本科</p>
      <h3 class="about-sub">联系与链接</h3>
      <div id="contactList"></div>
      <p class="about-contact-note">欢迎交流项目、实习与竞赛合作。</p>
    </div>
  </div>
</section>`;

h = h.slice(0, start) + about + h.slice(end);
fs.writeFileSync("index.html", h, "utf8");

let c = fs.readFileSync("css/pages.css", "utf8");
if (!c.includes(".about-stats")) {
  c += `
/* ---- 关于我：履历卡 ---- */
.about-lead {
  font-size: 13.5px;
  line-height: 1.95;
  color: var(--muted);
  margin: 0 0 20px
}
.about-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0 0 22px
}
.about-stats div {
  background: linear-gradient(160deg, #f7fbf9, #eff7f3);
  border: 1px solid rgba(30, 120, 100, .1);
  border-radius: 14px;
  padding: 12px 14px
}
.about-stats small {
  display: block;
  font-size: 10px;
  color: #8fa6a0;
  font-weight: 700;
  letter-spacing: .4px;
  margin-bottom: 4px
}
.about-stats strong {
  font-size: 16px;
  color: #1f4d43;
  font-weight: 800;
  letter-spacing: -.3px
}
.about-card .about-sub {
  margin: 24px 0 12px;
  font-size: 15px;
  letter-spacing: -.2px
}
.skill-groups { display: flex; flex-direction: column }
.skill-group {
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 14px;
  padding: 11px 0;
  border-bottom: 1px solid rgba(30, 120, 100, .08);
  align-items: start
}
.skill-group:last-child { border-bottom: 0 }
.skill-group > span {
  font-size: 11px;
  font-weight: 800;
  color: #2f7a68;
  letter-spacing: .4px;
  padding-top: 2px;
  white-space: nowrap
}
.skill-group p {
  font-size: 12.5px;
  line-height: 1.8;
  color: #5d746d;
  margin: 0
}
.course-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 4px
}
.course-list span {
  font-size: 10.5px;
  font-weight: 600;
  color: #3f7768;
  background: #f1f8f5;
  border: 1px solid rgba(30, 120, 100, .1);
  padding: 5px 10px;
  border-radius: 99px
}
.about-contact-note {
  font-size: 11px;
  color: #9aaaa4;
  line-height: 1.8;
  margin: 14px 0 0
}
body.dark .about-stats div {
  background: linear-gradient(160deg, #132f2a, #0f2823);
  border-color: rgba(145, 220, 195, .12)
}
body.dark .about-stats strong { color: #d7ebe4 }
body.dark .skill-group { border-color: rgba(145, 220, 195, .1) }
body.dark .skill-group p { color: #a2c2b8 }
body.dark .skill-group > span { color: #9bd0bd }
body.dark .course-list span {
  background: #142c26;
  border-color: rgba(110, 200, 170, .18);
  color: #9bd0bd
}
@media (max-width: 700px) {
  .about-stats { grid-template-columns: 1fr 1fr }
  .skill-group { grid-template-columns: 1fr; gap: 4px }
}
`;
  fs.writeFileSync("css/pages.css", c, "utf8");
}

console.log("关于我已更新");