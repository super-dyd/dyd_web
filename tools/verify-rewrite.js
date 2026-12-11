/* 核对 script.js 重写前后：数据字符串、函数名、DOM id 是否有遗漏。
   运行：node tools/verify-rewrite.js */
const fs = require("fs");

const a = fs.readFileSync("script.original.js", "utf8");
const b = fs.readFileSync("script.js", "utf8");

// 1) 双引号字符串（数据、选择器、id 等）是否都还在
const strings = (s) => [...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).filter((x) => x.length > 3);
const key = (x) => x.replace(/\s+/g, ""); // 忽略空白，排除“表达式加空格”造成的假差异
const setA = new Set(strings(a));
const setB = new Set(strings(b).map(key));
const missingStrings = [...setA].filter((x) => !setB.has(key(x)));

// 2) 函数名
const fns = (s) => new Set([...s.matchAll(/function\s+([A-Za-z_]\w*)/g)].map((m) => m[1]));
const missingFns = [...fns(a)].filter((x) => !fns(b).has(x));

// 3) getElementById 用到的 id
const ids = (s) => new Set([...s.matchAll(/getElementById\("([^"]+)"\)/g)].map((m) => m[1]));
const missingIds = [...ids(a)].filter((x) => !ids(b).has(x));

let ok = true;
for (const [name, miss] of [["字符串", missingStrings], ["函数", missingFns], ["DOM id", missingIds]]) {
  if (miss.length) {
    ok = false;
    console.log(`✘ ${name}缺失 ${miss.length}:`, miss.slice(0, 8));
  } else {
    console.log(`✔ ${name}无缺失`);
  }
}

console.log(ok ? "重写前后关键内容一致" : "存在遗漏");
process.exit(ok ? 0 : 1);