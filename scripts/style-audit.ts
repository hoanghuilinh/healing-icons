// Tìm icon có một style vẽ khác hẳn các style còn lại (loader-6 Outline Duo từng là hai vòng tròn trong khi ba style kia là một cung, 22/12/2026).
//   npm run icons:style-audit             sau npm run icons; ghi reports/style-audit.json (không commit), khoảng 20 giây
// Bốn phép so, mỗi phép lấy phần hình nằm ngoài hình kia quá 1 đơn vị (tỉ lệ trên diện tích, 0 là giống, 1 là khác hẳn):
//   net:  nét của Outline với nét của Outline Duo (bỏ lớp mờ): đáng lẽ gần như trùng.
//   khoi: khối của Fill với khối của Fill Duo (mọi lớp, lấp lỗ).
//   bong: bóng của Outline với bóng của Fill (lấp lỗ).
//   chiO: chi tiết khoét nhỏ của Fill (mắt, miệng, nút) với nét của Outline.
// Trên 0,1 nên xem bằng mắt; nhiều icon cao vì Fill cố ý đổ khối (judge, gap-x, sneeze).
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const U = 4, M = 1, W = (18 + 2 * M) * U, TOL = U; // px mỗi đơn vị, lề, cạnh ảnh, dung sai 1 đơn vị
const icons = (JSON.parse(readFileSync(path.join(ROOT, "public/icons.json"), "utf8")) as { icons: { name: string; category: string; styles: string[] }[] }).icons;

async function mask(style: string, name: string, dropTint: boolean): Promise<Uint8Array> {
  let svg = readFileSync(path.join(ROOT, "public/svg", style, `${name}.svg`), "utf8");
  if (dropTint) svg = svg.replace(/<(path|circle|rect|ellipse|line|polygon|polyline)\b[^>]*>/g, (t) => (/opacity="0?\.3"/.test(t) && /color-2/.test(t) ? "" : t));
  svg = svg.replace(/ (fill-|stroke-)?opacity="[^"]*"/g, "").replace(/var\(--hi-c2, ?currentColor\)|currentColor/g, "#000").replace(/width="24" height="24" viewBox="0 0 18 18"/, `width="${W}" height="${W}" viewBox="${-M} ${-M} ${18 + 2 * M} ${18 + 2 * M}"`);
  const { data, info } = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = new Uint8Array(W * W);
  for (let i = 0; i < out.length; i++) out[i] = data[i * info.channels + 3] > 127 ? 1 : 0;
  return out;
}
/** Lấp lỗ: mọi điểm không nối được ra mép ảnh. */
function solid(m: Uint8Array) {
  const seen = new Uint8Array(m.length), q = [0];
  seen[0] = 1;
  while (q.length) {
    const k = q.pop()!, x = k % W;
    for (const n of [x ? k - 1 : -1, x < W - 1 ? k + 1 : -1, k - W, k + W]) if (n >= 0 && n < m.length && !seen[n] && !m[n]) { seen[n] = 1; q.push(n); }
  }
  return seen.map((v) => 1 - v);
}
function grow(m: Uint8Array) {
  let a = m;
  for (const step of [1, W]) {
    const b = new Uint8Array(m.length);
    for (let k = 0; k < m.length; k++) if (a[k]) for (let d = -TOL; d <= TOL; d++) { const n = k + d * step; if (n >= 0 && n < m.length) b[n] = 1; }
    a = b;
  }
  return a;
}
function apart(a: Uint8Array, b: Uint8Array) {
  const one = (p: Uint8Array, g: Uint8Array) => { let n = 0, o = 0; for (let k = 0; k < p.length; k++) if (p[k]) { n++; if (!g[k]) o++; } return n ? o / n : 1; };
  return Math.max(one(a, grow(b)), one(b, grow(a)));
}

/** Chi tiết khoét nhỏ (dưới 5 đơn vị vuông) trong khối Fill: phần không có nét nào của b ở gần. */
function details(f: Uint8Array, b: Uint8Array) {
  const s = solid(f), g = grow(b), seen = new Uint8Array(f.length);
  let n = 0, miss = 0;
  for (let i = 0; i < f.length; i++) {
    if (!s[i] || f[i] || seen[i]) continue;
    const q = [i], all: number[] = [];
    seen[i] = 1;
    while (q.length) { const k = q.pop()!; all.push(k); for (const m of [k - 1, k + 1, k - W, k + W]) if (s[m] && !f[m] && !seen[m]) { seen[m] = 1; q.push(m); } }
    if (all.length > 5 * U * U) continue;
    n += all.length;
    for (const k of all) if (!g[k]) miss++;
  }
  return n ? miss / n : 0;
}

const res: { name: string; category: string; net: number; khoi: number; bong: number; chiO: number }[] = [];
const r2 = (v: number) => Math.round(v * 1000) / 1000;
for (let i = 0; i < icons.length; i += 32)
  res.push(...(await Promise.all(icons.slice(i, i + 32).map(async ({ name, category, styles }) => {
    const get = (s: string, drop = false) => (styles.includes(s) ? mask(s, name, drop) : Promise.resolve(null));
    const [o, od, f, fd] = await Promise.all([get("outline"), get("outline-duo", true), get("fill"), get("fill-duo")]);
    // Nở 1 đơn vị trước khi lấp lỗ: khe hở quanh huy hiệu ở góc không làm hở khối.
    const [os, fs, fds] = [o, f, fd].map((m) => m && solid(grow(m)));
    return { name, category, net: o && od ? r2(apart(o, od)) : 0, khoi: fs && fds ? r2(apart(fs, fds)) : 0, bong: os && fs ? r2(apart(os, fs)) : 0, chiO: o && f ? r2(details(f, o)) : 0 };
  }))));
writeFileSync(path.join(ROOT, "reports/style-audit.json"), JSON.stringify(res));
for (const k of ["net", "khoi", "bong", "chiO"] as const) {
  const s = [...res].sort((a, b) => b[k] - a[k]);
  console.log(`${k}: >0,1 ${res.filter((r) => r[k] > 0.1).length}, >0,2 ${res.filter((r) => r[k] > 0.2).length}, >0,3 ${res.filter((r) => r[k] > 0.3).length} | ${s.slice(0, 40).map((r) => `${r.name} ${r[k]}`).join(", ")}`);
}
