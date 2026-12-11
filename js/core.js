/* ==========================================================
   3. 内置 SVG 占位图
      没有真实图片时，按项目类型画一张抽象插画，保证离线也完整。
      kind：hero / bridge / server / solar / network / lab / resume
   ========================================================== */
function svgArt(kind, title = "") {
  // 每种图形一套配色：背景色、渐变色、点缀色
  const palettes = {
    hero: ["#e9fbf5", "#b9eee0", "#24b895"],
    bridge: ["#f7d6bd", "#8dcfc1", "#1c8d83"],
    server: ["#061c35", "#1d5b8c", "#5bc9ee"],
    solar: ["#d8f3fb", "#6ab7c9", "#e9c46a"],
    network: ["#071e3c", "#155f91", "#4be0c0"],
    lab: ["#e7f7f0", "#a8e8d3", "#198c75"],
    resume: ["#edf4ff", "#b7d3f5", "#3274b8"],
  };
  const p = palettes[kind] || palettes.hero;

  // 先按类型画出主体场景
  let scene = "";

  if (kind === "hero") {
    scene = `<path d="M0 310 Q160 220 300 300 T640 275 T1000 270 V600 H0Z" fill="#8ed9c5" opacity=".28"/><ellipse cx="720" cy="440" rx="270" ry="42" fill="#30b997" opacity=".18"/><g transform="translate(520 100)"><path d="M30 250 L70 65 Q75 45 100 40 L470 0 Q495 -3 490 24 L465 245Z" fill="#8bd8cf" stroke="#fff" stroke-width="8"/><path d="M65 222 L100 67 L454 27 L431 214Z" fill="#168d92"/><path d="M150 135 l45 -40 m-45 40 l45 40 m100 -80 l-45 40 45 40" fill="none" stroke="#b9fff0" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 255 Q250 220 520 255 L465 292 Q220 315 -20 285Z" fill="#e8fffa" stroke="#42c8a7" stroke-width="7"/></g><circle cx="850" cy="115" r="8" fill="#1dbd9a"/><circle cx="930" cy="180" r="5" fill="#1dbd9a"/>`;
  } else if (kind === "bridge") {
    scene = `<circle cx="790" cy="90" r="58" fill="#fff2d6" opacity=".85"/><path d="M0 280 Q250 240 500 285 T1000 260 V600 H0Z" fill="#5baea7" opacity=".35"/><path d="M80 365 Q500 330 920 360" fill="none" stroke="#315c72" stroke-width="12"/><path d="M250 180 V365 M710 160 V360" stroke="#315c72" stroke-width="12"/><path d="M250 180 Q480 430 710 160" fill="none" stroke="#315c72" stroke-width="7"/><path d="M250 185 L250 350 M310 218 L310 345 M370 250 L370 340 M430 280 L430 335 M490 300 L490 333 M550 280 L550 335 M610 245 L610 342 M670 205 L670 350" stroke="#fff" stroke-width="3" opacity=".8"/>`;
  } else if (kind === "server") {
    scene = `<g transform="translate(250 55)">${[0, 1, 2, 3].map(i => `<rect x="${i * 115}" y="${i * 13}" width="90" height="380" rx="12" fill="#0a2947" stroke="#4ebbe3" stroke-width="3"/><g fill="#6ce4f1">${[0, 1, 2, 3, 4, 5].map(j => `<circle cx="${i * 115 + 18}" cy="${j * 55 + 35}" r="5"/>`).join("")}</g><path d="M${i * 115 + 35} 35 h40 M${i * 115 + 35} 90 h40 M${i * 115 + 35} 145 h40 M${i * 115 + 35} 200 h40" stroke="#397da7" stroke-width="5"/></g>`).join("")}</g>`;
  } else if (kind === "solar") {
    scene = `<circle cx="790" cy="100" r="58" fill="#fff2c6"/><path d="M0 345 Q250 270 480 340 T1000 300 V600 H0Z" fill="#8ac8a7"/><g transform="translate(180 220) skewY(-12)">${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => `<rect x="${c * 105}" y="${r * 62}" width="96" height="52" rx="4" fill="#17678a" stroke="#c4f3ed" stroke-width="3"/>`).join("")).join("")}</g>`;
  } else if (kind === "network") {
    scene = `<g stroke="#37d7c0" stroke-width="2" opacity=".75">${Array.from({ length: 24 }, (_, i) => { let x = (i * 137) % 950 + 20, y = (i * 83) % 470 + 40; return `<path d="M500 290 L${x} ${y}"/>` }).join("")}</g><circle cx="500" cy="290" r="100" fill="#0f6284" opacity=".3"/><circle cx="500" cy="290" r="48" fill="#1bbfba" opacity=".65"/><circle cx="500" cy="290" r="20" fill="#d7fff6"/>${Array.from({ length: 24 }, (_, i) => { let x = (i * 137) % 950 + 20, y = (i * 83) % 470 + 40; return `<circle cx="${x}" cy="${y}" r="5" fill="#7df8df"/>` }).join("")}`;
  } else if (kind === "lab") {
    scene = `<rect x="220" y="90" width="560" height="360" rx="28" fill="#fff" opacity=".7" stroke="#8bd9c4" stroke-width="8"/><path d="M330 340 L420 260 L500 300 L640 165" fill="none" stroke="#119b7b" stroke-width="13" stroke-linecap="round"/><circle cx="640" cy="165" r="18" fill="#25c49b"/><g fill="#168e73"><circle cx="340" cy="180" r="26"/><rect x="310" y="220" width="60" height="12" rx="6"/></g>`;
  } else {
    scene = `<rect x="260" y="35" width="480" height="530" rx="18" fill="#fff" stroke="#b6d0ed" stroke-width="5"/><rect x="310" y="90" width="190" height="20" rx="8" fill="#3676b8"/><circle cx="665" cy="100" r="42" fill="#b7d5f4"/><g fill="#b5c9df">${Array.from({ length: 9 }, (_, i) => `<rect x="310" y="${155 + i * 38}" width="${i % 3 === 0 ? 340 : 270}" height="9" rx="4"/>`).join("")}</g><g fill="#4e88c3">${Array.from({ length: 6 }, (_, i) => `<rect x="310" y="${185 + i * 54}" width="70" height="13" rx="6"/>`).join("")}</g>`;
  }

  // 统一套进外框、渐变背景和底部标题
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><radialGradient id="glow"><stop stop-color="${p[2]}" stop-opacity=".35"/><stop offset="1" stop-color="${p[2]}" stop-opacity="0"/></radialGradient></defs><rect width="1000" height="600" fill="url(#g)"/><circle cx="780" cy="160" r="310" fill="url(#glow)"/>${scene}<text x="48" y="545" fill="${kind === "server" || kind === "network" ? "#d8fff8" : "#267c6d"}" font-family="Arial,sans-serif" font-size="19" letter-spacing="5" opacity=".8">${title.toUpperCase()}</text></svg>`;

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* ==========================================================
   4. 工具函数
   ========================================================== */

// 根据项目 id 决定用哪种占位图；有 image 就优先用真实图片
function artForProject(p) {
  const k =
    p.id === "qingqiao" ? "bridge" :
    p.id === "xinghuan" ? "server" :
    p.id === "microgrid" ? "solar" :
    p.id === "virtual-lab" ? "lab" :
    "network";
  return p.image || svgArt(k, p.title);
}

// 首页 Hero 的背景插画（CSS 变量 --hero-art）
const heroArt = svgArt("hero", "BUILD · CREATE · EXPLORE");
document.documentElement.style.setProperty("--hero-art", `url("${heroArt}")`);

// 转义用户内容里的特殊字符，避免拼 HTML 时出错
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

// 挑战指数星级：底层灰星 + 顶层金星，用宽度百分比实现半星（0.5 星 = 10%）
function ratingStars(value, label = "挑战指数", className = "") {
  const safe = Math.max(0, Math.min(5, Number(value) || 0));
  const pct = (safe / 5) * 100;
  const stars = "<i></i><i></i><i></i><i></i><i></i>";
  return `<span class="rating ${className}" aria-label="${esc(label)} ${safe.toFixed(1)} / 5"><span class="rating-label">${esc(label)}</span><span class="rating-stars" style="--rating:${pct}%" aria-hidden="true"><span class="rating-base">${stars}</span><span class="rating-fill">${stars}</span></span><span class="rating-value">${safe.toFixed(1)}</span></span>`;
}

