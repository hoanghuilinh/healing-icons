import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { theoRang, vanhRang } from "./gear-arrow-right.mjs";
// lon: bánh lớn phía trước (tâm 9,33 14,67); nho: bánh nhỏ phía sau. Bánh nhỏ bị cắt theo vòng tròn bán kính 11,5 quanh tâm bánh lớn (sát trong hai đầu nét của hình gốc), nên bánh lớn quay răng nào tới đó khe vẫn như nhau.
const LON = [9.3333, 14.6667], NHO = [16, 8], TY = 0.72414, HO = 11.5, s = (n, k = 2) => +n.toFixed(k);
/** Viền bánh 8 răng của vanhRang thu về cỡ khác, nét vẫn dày 2; mỗi cung bo tám khúc gộp còn bốn cho nhẹ (lệch 0,02). Điểm đo giữ quanh tâm 12 12. */
export const thuVanh = ({ d, diem, dai }, ty, [cx, cy]) => {
  const [, x, y, sau] = /^M([\d.-]+) ([\d.-]+)(.*)$/.exec(d), K = [...sau.matchAll(/l(-?[\d.]+) ?(-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]);
  let p = [+x, +y], cu = p.map((v, i) => s([cx, cy][i] + (v - 12) * ty)), ra = `M${cu.join(" ")}`;
  const so = (v) => `${s(v)}`.replace(/^(-?)0\./, "$1.");
  K.forEach(([u, v], i) => {
    p = [p[0] + u, p[1] + v]; const j = i % 21; if ((j > 1 && j < 10 && j % 2 === 0) || (j > 10 && j < 19 && j % 2 === 1)) return; // răng: 2 thẳng, 8 cung, 1 thẳng, 8 cung, 2 thẳng
    const m = p.map((w, q) => s([cx, cy][q] + (w - 12) * ty)), y1 = so(m[1] - cu[1]); ra += `l${so(m[0] - cu[0])}${y1[0] === "-" ? "" : " "}${y1}`; cu = m;
  });
  return { d: ra, diem: diem.map(([u, v, q]) => [12 + (u - 12) * ty, 12 + (v - 12) * ty, q * ty]), dai: dai * ty };
};
const NHANH = [vanhRang(-22.5, 3, 1), vanhRang(-22.5, 4, -1)].map((v) => thuVanh(v, TY, NHO));
const DAU = [[21.1905, 12.7053], [11.2946, 2.8067]], KHUNG = 25 / 3;
/** Bánh quay quá nửa răng thì viền lùi lại đúng một răng (hình không đổi vì răng nào cũng như nhau) để hai đầu nét luôn bắt đầu ở phía không bao giờ bị che.
 *  Hai bộ nhánh thay phiên: bộ này hiện thì bộ kia ẩn mà lùi, nên không có lúc nào thấy nhảy góc. Trả [[t0, t1, số độ cộng thêm], ...]. */
export const chiaRang = (goc, dur, b = 45) => {
  const G = [[0, dur, 0]];
  for (let t = 0; t < dur; t += 0.5) { const k = G.at(-1)[2], g = goc(t) + k; if (Math.abs(g) > b * 0.56) { G.at(-1)[1] = t; G.push([t, dur, k - Math.sign(g) * b]); } }
  return G;
};
/** Bỏ mốc thẳng hàng (lệch dưới sai). */
const gonDay = (m, sai) => { const ra = [m[0]]; let a = 0; for (let j = 2; j < m.length; j++) if (m.slice(a + 1, j).some(([t, v]) => Math.abs(m[a][1] + ((m[j][1] - m[a][1]) * (t - m[a][0])) / (m[j][0] - m[a][0]) - v) > sai)) ra.push(m[(a = j - 1)]); return [...ra, m.at(-1)]; };
const LE = 3, chuoi = (m, n) => m.map(([t, v]) => `${s(t, 3)}L ${s(v, n)}`).join(", "), luoi = (a, b) => { const T = [a]; for (let i = Math.floor(a / KHUNG) + 1; i * KHUNG < b - 1; i++) if (i * KHUNG > a + 1) T.push(i * KHUNG); return [...T, b]; };
/** Mốc kênh d của một nhánh: nét tự dừng khi vào gần tâm vật che dưới ho. xa(t, x, y): khoảng cách tới tâm đó, moi: đầu nét của hình gốc lúc nghỉ, lui: cuối lượt đầu nét ngắn hơn hình gốc bao nhiêu (để lúc đổi hình không giật). */
const catNet = ({ diem, dai }, dur, goc, doan, xa, moi, lui) => {
  const dau = (t, k) => { const g = ((goc(t) + k) * Math.PI) / 180, c = Math.cos(g), n = Math.sin(g); let q = 0; for (const [x, y, z] of diem) { const u = x - 12, v = y - 12; if (xa(t, u * c - v * n, u * n + v * c) < HO) break; q = z; } return q; };
  const s0 = diem.reduce((a, p) => { const h = Math.hypot(p[0] - moi[0], p[1] - moi[1]); return h < a[0] ? [h, p[2]] : a; }, [1e9, 0])[1], bu = s0 - dau(0, 0), ra = [], cuoi = doan.at(-1), bu1 = cuoi[1] === dur ? s0 - lui - dau(dur - 2, cuoi[2]) : 0;
  for (const [t0, t1, k] of doan) {
    const m = luoi(Math.max(0, t0 - LE), Math.min(dur, t1 + LE)).map((t) => [t, (1 - (dau(t, k) + bu * Math.max(0, 1 - t / 100) + bu1 * Math.max(0, 1 - Math.max(0, dur - 2 - t) / 100)) / dai) / 1.01]);
    ra.push(...gonDay(m, 0.1 / dai));
  }
  if (ra[0][0] > 0) ra.unshift([0, ra[0][1]]);
  return chuoi(ra, 4);
};
const VLON = "M17.6613 14.6667V14.26C17.6613 13.6747 17.2213 13.1827 16.6387 13.1173L15.3813 12.9773 14.804 11.5827 15.5947 10.5947C15.96 10.1373 15.924 9.4787 15.5093 9.064L14.932 8.4867C14.5173 8.072 13.8587 8.036 13.4013 8.4013L12.4133 9.192 11.0173 8.6147 10.8773 7.3573C10.812 6.7747 10.32 6.3347 9.7347 6.3347H8.9267C8.3413 6.3347 7.8493 6.7747 7.784 7.3573L7.644 8.6147 6.248 9.192 5.26 8.4013C4.8027 8.036 4.144 8.072 3.7293 8.4867L3.22 9.064C2.7373 9.4787 2.7013 10.1373 3.0667 10.5947L3.8573 11.5827 3.28 12.9773 2.0227 13.1173C1.44 13.1827 1 13.6747 1 14.26V15.0747C1 15.66 1.44 16.22 2.0227 16.2173L3.28 16.3573 3.8573 17.752 3.0667 18.74C2.7013 19.1973 2.7373 19.856 3.22 20.2707L3.7293 20.848C4.144 21.2627 4.8027 21.2987 5.26 20.9333L6.248 20.1427 7.644 20.72 7.784 21.9773C7.8493 22.56 8.3413 23 8.9267 23H9.7347C10.32 23 10.812 22.56 10.8773 21.9773L11.0173 20.72 12.4133 20.1427 13.4013 20.9333C13.8587 21.2987 14.5173 21.2627 14.932 20.848L15.5093 20.2707C15.924 19.856 15.96 19.1973 15.5947 18.74L14.804 17.752 15.3813 16.3573 16.6387 16.2173C17.2213 16.22 17.6613 15.66 17.6613 15.0747Z";
const VNHO = "M21.1905 12.7053C21.5385 12.3573 21.5693 11.804 21.2613 11.42L20.5972 10.5907 21.0827 9.4187 22.1385 9.3013C22.6279 9.2467 22.9972 8.8333 22.9972 8.3413H22.9999V7.656C22.9999 7.164 22.6305 6.7507 22.1412 6.696L21.0852 6.5787 20.6 5.4067 21.2639 4.5773C21.5705 4.1933 21.5399 3.64 21.1932 3.292L20.7079 2.8067C20.3599 2.4587 19.8065 2.428 19.4225 2.736L18.5932 3.4 17.4212 2.9147 17.3039 1.8587C17.2492 1.3693 16.8359 1 16.3439 1H15.6585C15.1665 1 14.7532 1.3693 14.6985 1.8587L14.5812 2.9147 13.4092 3.4 12.5799 2.736C12.1959 2.4293 11.6426 2.46 11.2946 2.8067";
const DLON = "M17.5187 12.9307 16.1107 12.7747 15.464 11.212 16.3493 10.1053C16.7587 9.5933 16.7187 8.8547 16.2533 8.3907L15.6067 7.744C15.1427 7.2787 14.404 7.2387 13.892 7.648L12.7853 8.5333 11.2213 7.8867 11.064 6.4787C10.9907 5.8253 10.44 5.3333 9.784 5.3333H8.88C8.224 5.3333 7.6733 5.8267 7.6 6.4787L7.4427 7.8867 5.8787 8.5333 4.772 7.648C4.26 7.2387 3.5213 7.2787 3.0573 7.744L2.4107 8.3907C1.9467 8.8547 1.9053 9.5933 2.3147 10.1053L3.2 11.212 2.5533 12.7747 1.1453 12.9307C.492 13.004 0 13.556 0 14.2107V15.124C0 15.78.4933 16.3307 1.1453 16.404L2.5533 16.56 3.2 18.1227 2.3147 19.2293C1.9053 19.7413 1.9453 20.48 2.4107 20.944L3.0573 21.5907C3.5213 22.056 4.26 22.096 4.772 21.6867L5.8787 20.8013 7.4427 21.448 7.6 22.856C7.6733 23.5093 8.224 24.0013 8.88 24.0013H9.784C10.44 24.0013 10.9907 23.508 11.064 22.856L11.2213 21.448 12.7853 20.8013 13.892 21.6867C14.404 22.096 15.1427 22.056 15.6067 21.5907L16.2533 20.944C16.7173 20.48 16.7587 19.7413 16.3493 19.2293L15.464 18.1227 16.1107 16.56 17.5187 16.404C18.172 16.3307 18.664 15.7787 18.664 15.124V14.2107C18.664 13.5547 18.1707 13.004 17.5187 12.9307Z";
// Fill Duo: bánh nhỏ đặc, tâm 17 7, khoét lỗ trục (đi theo bánh nhỏ) và vùng né bánh lớn (đi theo bánh lớn).
const rang = (() => { // một răng hướng phải của bánh nhỏ đặc, quay đủ tám lần quanh 17 7
  const R = [[5.0855, 1.4211], [6.1415, 1.3039], ["C", 6.6308, 1.2492, 7, 0.8357, 7, 0.3439], [7, -0.3443], ["C", 7, -0.8361, 6.6308, -1.2493, 6.1415, -1.304], [5.0855, -1.4212]];
  let d = "";
  for (let k = 0; k < 8; k++) { const g = (-k * Math.PI) / 4, q = (x, y) => `${s(17 + x * Math.cos(g) - y * Math.sin(g), 3)} ${s(7 + x * Math.sin(g) + y * Math.cos(g), 3)}`; for (const p of R) d += p[0] === "C" ? `C${q(p[1], p[2])} ${q(p[3], p[4])} ${q(p[5], p[6])}` : `${d ? "L" : "M"}${q(...p)}`; }
  return d + "Z";
})();
// Hai đầu vùng né cắt theo bán kính bánh nhỏ: cắt theo vòng quanh bánh lớn thì răng lướt qua để lại râu mảnh.
// vong: đĩa né quanh bánh lớn, phồng lên lúc quay để đầu răng không quẹt vào khoé vùng né.
const NE = "M12.4001 4.4065C12.808 4.9255 12.8645 5.3672 12.9807 5.8509 13.4937 5.5371 14.09 5.3672 14.6955 5.3672 15.0287 5.3672 15.3489 5.4313 15.6583 5.526L18.482 8.3324C18.7557 9.2172 18.6528 10.1967 18.1499 11.0163 18.6343 11.1331 19.0855 11.1932 19.5935 11.5999L20.9 13.92 20 19 9 20 4 15 5 4 10.08 3.1Z";
const tron = (cx, cy, r) => `M${s(cx - r, 4)} ${cy}a${r} ${r} 0 1 0 ${s(2 * r, 4)} 0a${r} ${r} 0 1 0 ${s(-2 * r, 4)} 0Z`, [LX, LY] = LON;
/** Nét viền kèm ruột đặc cùng màu. */
const dacNet = (h) => (h.includes("--hi-c2") ? h.replace('fill="none" ', "").replace('style="', 'style="fill:var(--hi-c2,currentColor);') : h.replace('fill="none"', 'fill="currentColor"'));
const nho = (c) => net("nghi", VNHO, c) + [...NHANH, ...NHANH].map((v, i) => net(`v${i}`, v.d, c, AN)).join(""), truc = (c) => dacNet(net("truc", tron(LX, LY, 1.6667), c));
const lonDac = khoet(den("truc", tron(LX, LY, 2.6667)), mang("lon", DLON));
export const VE = {
  outline: net("lon", VLON) + nho(2) + truc(2), "outline-duo": khoet(den("truc", tron(LX, LY, 2.3333)), mang("lon", VLON, 2, 'opacity=".3"')) + net("lon", VLON) + nho(1) + truc(1),
  fill: lonDac + nho(2), "fill-duo": khoet(den("ne", NE) + den("vong", tron(LX, LY, 9.4)) + den("loNho", tron(17, 7, 2)), mang("nho", rang, 2, 'opacity=".4"'), "n") + lonDac,
};
/** rl, rn: góc bánh lớn, bánh nhỏ tính theo răng; lon, nho: { tx, ty } của mỗi bánh; truc: mốc s của trục bánh lớn. Mốc đếm bằng khung 60 Hz. */
export const haiBanh = (dur, { rl, rn, lon = {}, nho = {}, truc, lui = 0.27 }) => {
  const k = (o) => Object.fromEntries(Object.entries(o).map(([a, v]) => [a, k60(v)])), L = k(lon), N = k(nho), RL = theoRang(8, k60(rl), dur), RN = theoRang(8, k60(rn), dur), f = (o, c) => (o[c] ? doc(c, o[c], dur) : () => 0);
  const goc = doc("r", RN, dur), [lx, ly, nx, ny] = [f(L, "tx"), f(L, "ty"), f(N, "tx"), f(N, "ty")], op = (a, b) => `0L ${a}, 1L ${a}, 2L ${b}, ${dur - 2}L ${b}, ${dur - 1}L ${a}`;
  const doan = chiaRang(goc, dur), xa = (t, x, y) => Math.hypot(NHO[0] + nx(t) + x - LX - lx(t), NHO[1] + ny(t) + y - LY - ly(t));
  const BO = [0, 1].map((j) => doan.filter((_, i) => i % 2 === j)).filter((v) => v.length), nhanh = BO.flatMap((v, j) => {
    const r = v.flatMap(([a, b, k]) => gonDay(luoi(Math.max(0, a - LE), Math.min(dur, b + LE)).map((t) => [t, goc(t) + k]), 0.4)); if (r[0][0] > 0) r.unshift([0, r[0][1]]);
    const o = v.flatMap(([a, b]) => [...(a ? [[a, 0], [a + 0.6, 1]] : [[0, 0], [1, 0], [2, 1]]), ...(b < dur ? [[b, 1], [b + 0.6, 0]] : [[dur - 2, 1], [dur - 1, 0]])]); if (o[0][0] > 0) o.unshift([0, 0]);
    return [[`w${j}`, { o: NHO.join(" "), r: chuoi(r, 2), ...N, op: chuoi(o, 0) }], ...DAU.map((d, i) => [`v${i + 2 * j}`, { o: NHO.join(" "), up: `w${j}`, d: catNet(NHANH[i], dur, goc, v, xa, d.map((w, q) => w - NHO[q] + 12), lui) }])];
  });
  return spec(dur, {
    lon: { o: LON.join(" "), deu: 45, r: RL, ...L }, truc: { o: LON.join(" "), ...L, ...(truc ? { s: k60(truc) } : {}) }, ne: { o: LON.join(" "), ...L }, vong: { o: LON.join(" "), ...L, s: `66.667S 1.09, ${dur - 83.333}L 1.09, ${dur - 16.667}S 1` },
    nho: { o: "17 7", deu: 45, r: RN, ...N }, loNho: { o: "17 7", ...N }, nghi: { o: NHO.join(" "), op: op(1, 0) },
    ...Object.fromEntries(nhanh),
  }, { tron: true });
};
export default {
  y: "Kẹt răng: bánh lớn nhích tới thì cấn, hai bánh ép vào nhau gồng giật qua giật lại không nhúc nhích nổi, rồi bật ra quay vù ngược chiều nhau ba răng, khựng lại và khớp cạch",
  spec: haiBanh(950, {
    rl: "5S -.14, 10S .36, 13S .14, 16S .42, 19S .18, 22S .46, 24L .46, 38S 3.1, 43S 2.94, 49S 3", rn: "6S .12, 10S -.42, 13S -.08, 16S -.43, 19S -.1, 22S -.44, 24L -.44, 38S -3.12, 43S -2.94, 49S -3",
    lon: { tx: "5S .2, 10S .9, 13S .5, 16S 1, 19S .6, 22S 1.1, 24L 1.1, 31S .15, 56.9L .15, 57L 0", ty: "5S -.2, 10S -.9, 13S -.5, 16S -1, 19S -.6, 22S -1.1, 24L -1.1, 31S -.15, 56.9L -.15, 57L 0" }, nho: { tx: "4S -.15, 56.9L -.15, 57L 0", ty: "4S .15, 56.9L .15, 57L 0" }, truc: "5S 1, 10S .82, 24L .82, 32O 1.18, 42S 1",
  }),
  ve: VE,
};
