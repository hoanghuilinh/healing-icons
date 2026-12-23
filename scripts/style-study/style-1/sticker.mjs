// Vẽ sticker và mặt in cho style 1: node sticker.mjs   (ra ở ra/st/*.png và bảng xem ra/st.png)
// Hình trên sticker lấy từ bộ 2D của chính Healing Icons; cần font Inter trong máy.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const DAY = path.dirname(fileURLToPath(import.meta.url)), R = path.join(DAY, "../../../icons/fill"), RA = path.join(DAY, "ra/st");
const tim = {}; for (const c of fs.readdirSync(R)) for (const f of fs.readdirSync(path.join(R, c))) tim[f.slice(0, -4)] = path.join(R, c, f);
const icon = (n, mau, cx, cy, s, xoay = 0) => { const t = fs.readFileSync(tim[n], 'utf8'); const ds = [...t.matchAll(/<(path|circle|rect|ellipse|polygon)\b[^>]*>/g)].map(m => m[0].replace(/\s(fill|stroke|data-color|stroke-width)="[^"]*"/g, '').replace(/\/?>$/, '/>')).join(''); return `<g transform="translate(${cx} ${cy}) rotate(${xoay}) scale(${s / 18}) translate(-9 -9)" fill="${mau}">${ds}</g>`; };
const P = a => 'M' + a.map(p => p.map(v => v.toFixed(2)).join(' ')).join('L') + 'Z';
const hoa = (n, r, k) => { let s = `<circle cx="50" cy="50" r="${r}"/>`; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI - Math.PI / 2; s += `<circle cx="${50 + r * Math.cos(a)}" cy="${50 + r * Math.sin(a)}" r="${k}"/>`; } return s; };
const no = (n, a, b) => { const q = []; for (let i = 0; i < n * 2; i++) { const t = i / n * Math.PI, r = i % 2 ? b : a; q.push([50 + r * Math.sin(t), 50 - r * Math.cos(t)]); } return `<path d="${P(q)}"/>`; };
const oval = (a, b, e = 2, x = 50, y = 50) => { const q = []; for (let i = 0; i < 120; i++) { const t = i / 60 * Math.PI, c = Math.cos(t), s = Math.sin(t); q.push([x + a * Math.sign(c) * Math.abs(c) ** (2 / e), y + b * Math.sign(s) * Math.abs(s) ** (2 / e)]); } return `<path d="${P(q)}"/>`; };
const ve = (w, h, k) => { const x = 50 - w / 2, y = 50 - h / 2; return `<path d="M${x} ${y}H${x + w}V${50 - k}A${k} ${k} 0 0 0 ${x + w} ${50 + k}V${y + h}H${x}V${50 + k}A${k} ${k} 0 0 0 ${x} ${50 - k}Z"/>`; };
const chuoi = (n, r) => Array.from({ length: n }, (_, i) => `<circle cx="${50 + (i - (n - 1) / 2) * r * 1.45}" cy="50" r="${r}"/>`).join('');
// ten: [nền (hình), màu nền, viền trắng, phần trên, khung nhìn]
const ST = {
  cuoi: [oval(40, 40, 2.1), '#cbdc18', 0, `<circle cx="50" cy="50" r="31" fill="#1b1a1b"/>` + icon('face-smile', '#cbdc18', 50, 50, 82)],
  sao: [hoa(8, 25, 13), '#7440dc', 0, icon('sparkle', '#f6f3f2', 50, 50, 44)],
  mui: [oval(39, 39), '#2458e6', 0, icon('arrow-up-right', '#f7f5f4', 50, 50, 52)],
  tim: [icon('heart', 'inherit', 50, 51, 84, -8), '#f483cf', 5, ''],
  cau: [oval(30, 40), '#f7f4f2', 0, `<g transform="translate(50 50) scale(.75 1) translate(-50 -50)">${icon('globe', '#c04fd0', 50, 50, 86)}</g>`],
  no: [no(13, 45, 33), '#ea3417', 0, icon('percentage', '#f8f5f4', 50, 50, 40, -12)],
  ve: [ve(84, 46, 7), '#c2e01a', 0, icon('star', '#1f2a10', 50, 50, 26, -8)],
  tenlua: [icon('rocket', 'inherit', 50, 50, 80), '#2d5fea', 5, ''],
  chuoi: [chuoi(5, 12), '#2fb457', 0, ''],
  chan: [oval(40, 38, 2.4), '#f6f3f1', 0, icon('paw', '#ee5a22', 50, 50, 54, 14)],
  chan2: [oval(40, 38, 2.4), '#ef5a22', 0, icon('paw', '#fbf4f0', 50, 50, 54, 14)],
  ghim: [icon('map-pin', 'inherit', 50, 50, 86), '#ec3a1f', 5, ''],
  vuong: [hoa(6, 24, 17), '#1c1b1c', 0, icon('crown', '#ffc93a', 50, 50, 44, -8)],
  co: [icon('clover', 'inherit', 50, 50, 84, 12), '#2aa84c', 5, ''],
  gio: [oval(40, 28, 2.2), '#f7f5f3', 0, icon('cart-shopping', '#1c1b1c', 50, 50, 36)],
  tia: [no(8, 44, 36), '#f4b51f', 0, icon('bolt', '#1c1b1c', 50, 50, 46)],
  hoahong: [icon('flower', 'inherit', 50, 50, 86, 10), '#f27cc9', 5, ''],
  hanhtinh: [oval(41, 41), '#1b1a1b', 0, icon('planet', '#ff8f5a', 50, 50, 56, -10)],
  mat: [icon('eye', 'inherit', 50, 50, 88), '#ef6a2a', 5, ''],
  tinnhan: [icon('message-smile', 'inherit', 50, 50, 84), '#1f6df2', 5, ''],
  la: [oval(40, 33, 2.6), '#f7f4f2', 0, icon('leaf', '#1f9e4e', 50, 50, 46)],
  bong: [hoa(5, 22, 19), '#f7f4f3', 0, icon('sparkle', '#ec5fb8', 50, 50, 40)],
  soc: [chuoi(4, 14), '#1b1a1b', 0, ''],
  vetim: [ve(84, 50, 8), '#b65be0', 0, ''],
  nac: [oval(38, 38), '#e9e6e4', 0, icon('star', '#ffffff', 50, 50, 50, 8)],
  mon: [oval(40, 40, 2.1), '#23b35a', 0, icon('arrow-up-right', '#f2fff6', 50, 50, 50, 90)],
  nhac: [oval(40, 34, 2.8), '#ef6a2a', 0, icon('music', '#fbf6f3', 48, 50, 42)],
};
const svg = ([nen, mau, vien, tren], k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" id="s">${k === 'mon' || k === 'soc' ? '<defs><filter id="mm" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 26 0 0 0 -8.2"/><feComposite in="SourceGraphic" operator="in"/></filter></defs><g filter="url(#mm)">' : '<g>'}${vien ? `<g style="fill:#f6f4f3;stroke:#f6f4f3;stroke-width:${vien * 2};stroke-linejoin:round">${nen.replace(/fill="inherit"/g, `style="stroke-width:${vien * 2 / (84 / 18)}"`)}</g>` : ''}<g fill="${mau}">${nen.replace(/fill="inherit"/g, '')}</g>${tren}</g></svg>`;
const so = Array.from({ length: 31 }, (_, i) => i + 1), cot = 7;
const lich = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 110" id="s"><rect width="140" height="110" fill="#f5f2f0"/>${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((c, i) => `<text x="${16 + i * 18}" y="15" font-size="7.4" font-weight="700" fill="#a39c9a" text-anchor="middle" font-family="Inter">${c}</text>`).join('')}${so.map(n => { const k = n + 1, x = 16 + (k % cot) * 18, y = 31 + Math.floor(k / cot) * 16.6; return (n === 12 ? `<circle cx="${x}" cy="${y - 3.4}" r="8" fill="#ea3a1c"/>` : '') + `<text x="${x}" y="${y}" font-size="9.6" font-weight="650" fill="${n === 12 ? '#fff' : '#232122'}" text-anchor="middle" font-family="Inter">${n}</text>`; }).join('')}</svg>`;
const quet = `<pattern id="q" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><rect y="2.6" width="4" height="1.4" fill="#000" fill-opacity=".34"/></pattern><mask id="m"><rect width="300" height="220" fill="url(#q)"/></mask><filter id="g" filterUnits="userSpaceOnUse" x="0" y="0" width="300" height="220"><feGaussianBlur stdDeviation="7"/></filter>`;
const mat = `<g fill="none" stroke="#d9fbff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"><path d="M62 112a26 27 0 0 1 52 0"/><path d="M186 112a26 27 0 0 1 52 0"/><path stroke-width="9" d="M130 138q10 15 20 0q10 15 20 0"/></g><path fill="#ff9fce" d="M142 123h16l-8 9z"/>`;
const manmeo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" id="s"><defs>${quet}<pattern id="v" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#282526"/><rect y="3.4" width="6" height="2.6" fill="#131112"/></pattern><radialGradient id="r" cx=".5" cy=".45" r=".72"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs><rect width="300" height="220" rx="50" fill="url(#v)"/><rect width="300" height="220" rx="50" fill="url(#r)"/><g filter="url(#g)" opacity=".8"><g fill="none" stroke="#1fc3ff" stroke-width="17" stroke-linecap="round"><path d="M62 112a26 27 0 0 1 52 0"/><path d="M186 112a26 27 0 0 1 52 0"/></g></g><g mask="url(#m)">${mat}</g></svg>`;
const the = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 120" id="s"><rect width="92" height="120" fill="#f6f3f2"/><rect width="92" height="26" fill="#ef5a22"/>${icon('user', '#2458e6', 46, 60, 46)}<rect x="18" y="92" width="56" height="6" rx="3" fill="#2a2829"/><rect x="28" y="103" width="36" height="5" rx="2.5" fill="#b9b2b0"/></svg>`;
const vach = Array.from({ length: 34 }, (_, i) => `<rect x="${10 + i * 2.3}" y="66" width="${[1.5, .8, 1.1, .6][(i * 7) % 4]}" height="20" fill="#1c1b1c"/>`).join('');
const nhan = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 96" id="s"><rect width="100" height="96" rx="5" fill="#7ed321"/><rect x="4" y="4" width="92" height="88" rx="3" fill="none" stroke="#1c1b1c" stroke-width="1"/><rect x="9" y="9" width="26" height="26" rx="3" fill="#1c1b1c"/>${icon('location-3', '#7ed321', 22, 22, 18)}<rect x="41" y="11" width="46" height="5" fill="#1c1b1c"/><rect x="41" y="20" width="34" height="4" fill="#1c1b1c"/><rect x="41" y="28" width="40" height="4" fill="#1c1b1c"/><rect x="4" y="41" width="92" height="1" fill="#1c1b1c"/><rect x="10" y="48" width="30" height="5" fill="#1c1b1c"/><rect x="10" y="57" width="52" height="4" fill="#1c1b1c"/>${vach}</svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1300, height: 1300 } }); fs.mkdirSync(RA, { recursive: true });
  const chup = async (n, s, w) => { await p.setContent(`<style>body{margin:0}#s{display:block;width:${w}px;height:auto}</style>${s}`); await p.evaluate(() => document.fonts.ready); await p.locator('#s').screenshot({ path: `${RA}/${n}.png`, omitBackground: true }); };
  for (const [n, d] of Object.entries(ST)) await chup(n, svg(d, n), 900);
  await chup('lich', lich, 1200); await chup('manmeo', manmeo, 1200); await chup('the', the, 700); await chup('nhan', nhan, 800);
  const all = [...Object.keys(ST), 'lich', 'manmeo', 'the', 'nhan']; await p.setViewportSize({ width: 1260, height: 760 });
  await p.setContent(`<body style="margin:0;background:#8d9a94;display:flex;flex-wrap:wrap;gap:6px;padding:6px;font:11px Inter">${all.map(n => `<div style="width:170px;text-align:center"><img style="height:120px;max-width:165px;object-fit:contain" src="data:image/png;base64,${fs.readFileSync(`${RA}/${n}.png`).toString('base64')}"><br>${n}</div>`).join('')}`); await p.waitForTimeout(300); await p.screenshot({ path: path.join(DAY, 'ra/st.png') }); await b.close();
})();
