// So hình giữa các style của cùng một icon, tìm style vẽ khác hẳn (dùng cho icons:style-audit và icons:import).
// Mỗi phép lấy phần hình nằm ngoài hình kia quá 1,33 đơn vị (tỉ lệ trên diện tích, 0 là giống, 1 là khác hẳn):
//   net:  nét của Outline với nét của Outline Duo (bỏ lớp mờ): đáng lẽ gần như trùng.
//   khoi: khối của Fill với khối của Fill Duo (mọi lớp, lấp lỗ).
//   bong: bóng của Outline với bóng của Fill (lấp lỗ).
//   chiO: chi tiết khoét nhỏ của Fill (mắt, miệng, nút) với nét của Outline.
// Trên GAP_LIMIT nên xem bằng mắt; vài icon cao vì Fill cố ý đổ khối (judge, gap-x, sneeze).
import sharp from "sharp";
import { FRAME, type StyleId } from "../../src/lib/icon-types.ts";

export const GAP_LIMIT = 0.1;
export const GAP_LABEL = { net: "nét Outline khác Outline Duo", khoi: "khối Fill khác Fill Duo", bong: "bóng Outline khác Fill", chiO: "chi tiết Fill không có ở Outline" } as const;
export type Gaps = Record<keyof typeof GAP_LABEL, number>;
const M = 4 / 3, W = 80, TOL = 4; // lề (đơn vị), cạnh ảnh và dung sai (px, mỗi đơn vị 3 px)

async function mask(body: string, dropTint: boolean): Promise<Uint8Array> {
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}" viewBox="${-M} ${-M} ${FRAME + 2 * M} ${FRAME + 2 * M}">${body}</svg>`;
  if (dropTint) svg = svg.replace(/<(path|circle|rect|ellipse|line|polygon|polyline)\b[^>]*>/g, (t) => (/opacity="0?\.3"/.test(t) && /color-2/.test(t) ? "" : t));
  svg = svg.replace(/ (fill-|stroke-)?opacity="[^"]*"/g, "").replace(/var\(--hi-c2, ?currentColor\)|currentColor/g, "#000");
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

/** Chi tiết khoét nhỏ (dưới 80 px, khoảng 9 đơn vị vuông) trong khối Fill: phần không có nét nào của b ở gần. */
function details(f: Uint8Array, b: Uint8Array) {
  const s = solid(f), g = grow(b), seen = new Uint8Array(f.length);
  let n = 0, miss = 0;
  for (let i = 0; i < f.length; i++) {
    if (!s[i] || f[i] || seen[i]) continue;
    const q = [i], all: number[] = [];
    seen[i] = 1;
    while (q.length) { const k = q.pop()!; all.push(k); for (const m of [k - 1, k + 1, k - W, k + W]) if (s[m] && !f[m] && !seen[m]) { seen[m] = 1; q.push(m); } }
    if (all.length > 80) continue;
    n += all.length;
    for (const k of all) if (!g[k]) miss++;
  }
  return n ? miss / n : 0;
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;
/** bodies: phần thân SVG đã chuẩn hoá của từng style (thiếu style nào thì bỏ phép so đó). */
export async function styleGaps(bodies: Partial<Record<StyleId, string>>): Promise<Gaps> {
  const get = (s: StyleId, drop = false) => (bodies[s] ? mask(bodies[s], drop) : Promise.resolve(null));
  const [o, od, f, fd] = await Promise.all([get("outline"), get("outline-duo", true), get("fill"), get("fill-duo")]);
  // Nở 1,33 đơn vị trước khi lấp lỗ: khe hở quanh huy hiệu ở góc không làm hở khối.
  const [os, fs, fds] = [o, f, fd].map((m) => m && solid(grow(m)));
  return { net: o && od ? r3(apart(o, od)) : 0, khoi: fs && fds ? r3(apart(fs, fds)) : 0, bong: os && fs ? r3(apart(os, fs)) : 0, chiO: o && f ? r3(details(f, o)) : 0 };
}
