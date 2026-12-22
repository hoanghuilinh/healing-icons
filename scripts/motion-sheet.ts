// Bảng khung hình: chụp Animated SVG (public/svg-animated/) của vài icon ở nhiều thời điểm thành một ảnh PNG để duyệt
// chuyển động bằng mắt (mỗi hàng một icon x style, mỗi cột một thời điểm). Chạy sau npm run icons.
//   npm run motion:sheet -- bell,heart,wifi
//   npm run motion:sheet -- bell --styles outline,fill --times 0,100,200,400,800 --out reports/bell.png
//   npm run motion:sheet -- --random 40 --styles outline-duo     (ngẫu nhiên trong icon có keyframe tự sinh)
// Mặc định: 4 style, 9 thời điểm 0 đến 1100 ms, ghi reports/motion-sheet.png (không commit).
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = path.resolve(import.meta.dirname, "..");
const DIR = path.join(ROOT, "public/svg-animated");

const args = process.argv.slice(2);
const opt = (k: string, d: string) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args.splice(i, 2)[1] : d;
};
const styles = opt("styles", "outline,outline-duo,fill,fill-duo").split(",");
const times = opt("times", "0,80,160,260,380,520,700,900,1100").split(",").map(Number);
const out = path.resolve(ROOT, opt("out", "reports/motion-sheet.png"));
const random = Number(opt("random", "0"));

const kfFile = (f: string) => JSON.parse(readFileSync(path.join(ROOT, "motion/keyframes", f), "utf8")) as Record<string, { kind?: string }>;
const auto = kfFile("auto.json");
// Nhãn theo nguồn chuyển động đang dùng (thứ tự gộp như icons-build); kiểu nhấn chỉ ở vài style thì ghi rõ style.
const custom = kfFile("custom.json"), inwardKf = kfFile("inward.json") as Record<string, { styles?: string[] }>;
const handSet = new Set([...Object.keys(kfFile("springs.json")), ...Object.keys(kfFile("remade.json"))]);
const kind = (n: string, s: string) => {
  if (handSet.has(n)) return "làm tay";
  const inw = inwardKf[n];
  if (inw && (!inw.styles || inw.styles.includes(s))) return "nhấn vào trong";
  if (n in custom) return "làm riêng";
  return auto[n]?.kind ?? "preset";
};
let names = (args[0] ?? "").split(",").filter(Boolean);
if (random) names = Object.keys(auto).sort(() => Math.random() - 0.5).slice(0, random).sort();
if (!names.length) {
  console.error("Cần tên icon: npm run motion:sheet -- bell,heart (hoặc --random 40).");
  process.exit(1);
}

let rows = "";
for (const n of names) {
  for (const s of styles) {
    const f = path.join(DIR, s, `${n}.svg`);
    if (!existsSync(f)) {
      console.warn(`  bỏ qua ${n} ${s}: chưa có file (chạy npm run icons?)`);
      continue;
    }
    const svg = readFileSync(f, "utf8").replace('width="24" height="24"', 'width="56" height="56"');
    rows += `<tr><td>${n}<br><small>${kind(n, s)} · ${s}</small></td>${times.map((t) => `<td data-t="${t}">${svg}</td>`).join("")}</tr>`;
  }
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 200 }, deviceScaleFactor: 1 });
await page.setContent(
  `<style>body{font:11px sans-serif;margin:4px;color:#111}td{padding:2px 6px;border-bottom:1px solid #eee;--hi-c2:#10b98166}</style>` +
    `<table><tr><td></td>${times.map((t) => `<td>${t}ms</td>`).join("")}</tr>${rows}</table>`,
);
await page.evaluate(() => {
  for (const td of document.querySelectorAll<HTMLElement>("td[data-t]")) {
    for (const a of td.getAnimations({ subtree: true })) {
      a.pause();
      a.currentTime = Number(td.dataset.t);
    }
  }
});
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(`motion:sheet: ${names.length} icon, ${styles.length} style, ${times.length} thời điểm -> ${path.relative(ROOT, out)}`);
