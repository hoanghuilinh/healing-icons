import { spec, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { roi } from "./position-bottom.mjs";
// ===== Dùng chung cho position-center, position-right: tấm đặc có cạnh phồng ra, lõm vào và hàng chấm quanh khung =====
const V = [3.6667, 7.8333, 12, 16.1667, 20.3333], RAD = Math.PI / 180, s = (v, n = 2) => `${+v.toFixed(n)}`.replace(/^(-?)0\./, "$1.");
/** Chỗ của chấm theo tên: c03 là cột 0 hàng 3. */
export const choCham = (n) => [V[+n[1]], V[+n[2]]];
const tron = (n) => { const [x, y] = choCham(n); return `M${s(x - 1, 4)} ${s(y, 4)}a1 1 0 1 1 2 0a1 1 0 1 1-2 0Z`; };
/** Hàng chấm; C là các chấm có động, bo: chấm đi chung bộ phận với chấm khác. Mỗi bộ phận một đường. */
export const veCham = (ten, C, mau = 1, bo = {}) => {
  const N = new Map();
  for (const n of ten) { const p = bo[n] ?? n, k = C[p] ? p : "nen"; N.set(k, (N.get(k) ?? "") + tron(n)); }
  return [...N].map(([k, d]) => mang(k, d, mau)).join("");
};
/** Tấm theo đường giữa nét: khung [x1, y1, x2, y2], bo góc o, a: độ phồng của cạnh trên, phải, dưới, trái (góc ở đầu cạnh, âm là lõm). Cạnh là cung tròn nối liền hướng với góc bo. diem: trả các điểm để đo thay vì đường d. */
export const tamPhong = ([x1, y1, x2, y2], o, a = [0, 0, 0, 0], n = 2, diem = false) => {
  // Góc bo i nối cạnh i với cạnh i + 1: đi từ hướng pháp tuyến cạnh i (cộng độ phồng) tới hướng cạnh i + 1 (trừ độ phồng).
  const goc = [[x2 - o, y1 + o], [x2 - o, y2 - o], [x1 + o, y2 - o], [x1 + o, y1 + o]].map(([x, y], i) => ({ x, y, u: 90 * i - 90 + a[i], v: 90 * i - a[(i + 1) % 4] }));
  const p = ({ x, y }, q) => [x + o * Math.cos(q * RAD), y + o * Math.sin(q * RAD)], ke = (i) => goc[(i + 1) % 4], k = (i) => a[(i + 1) % 4];
  if (diem) return goc.flatMap((g, i) => {
    const q = p(g, g.v), r = p(ke(i), ke(i).u), dx = r[0] - q[0], dy = r[1] - q[1], b = Math.tan((k(i) * RAD) / 2) / 2;
    return [...[0, 0.5, 1].map((t) => p(g, g.u + (g.v - g.u) * t)), ...Array.from({ length: 15 }, (_, j) => { const t = (j + 1) / 16, h = 4 * b * t * (1 - t); return [q[0] + dx * t + dy * h, q[1] + dy * t - dx * h]; })];
  });
  // Toạ độ tương đối, cộng dồn từ số đã làm tròn nên không lệch.
  let nay = p(goc[0], goc[0].u).map((v) => +v.toFixed(n));
  const dau = `M${s(nay[0], n)} ${s(nay[1], n)}`, toi = (r) => { const d = r.map((v, i) => +(v - nay[i]).toFixed(n)); nay = nay.map((v, i) => v + d[i]); return s(d[0], n) + (d[1] < 0 ? "" : " ") + s(d[1], n); };
  const cung = (R, k, r) => `a${R} ${R} 0 0 ${k > 0 ? 1 : 0} ${toi(r)}`, canh = (q, r, k) => (Math.abs(k) < 0.5 ? `l${toi(r)}` : cung(s(Math.hypot(r[0] - q[0], r[1] - q[1]) / 2 / Math.sin(Math.abs(k) * RAD), 1), k, r));
  return `${dau}${goc.map((g, i) => cung(s(o, n), 1, p(g, g.v)) + (i < 3 || a[0] ? canh(p(g, g.v), p(ke(i), ke(i).u), k(i)) : "")).join("")}Z`;
};
/** Bốn kiểu: P là các dáng của tấm, ve: dáng thành đường d, C, bo: như ở veCham. */
export const bonKieu = (P, ve, ten, C, bo) => ({ outline: veCham(ten, C, 1, bo) + lopDang(P, ve, "net", 2), "outline-duo": mo(0.3, lopDang(P, ve, "mang", 2)) + veCham(ten, C, 1, bo) + lopDang(P, ve, "net"), fill: veCham(ten, C, 1, bo) + lopDang(P, ve, "dac", 2), "fill-duo": mo(0.4, veCham(ten, C, 2, bo)) + lopDang(P, ve, "dac") });
/** Dãy mốc của một hàm, bỏ điểm nào nối thẳng cũng ra. */
const gonMoc = (f, dur, du = 0.07) => {
  const m = ghi(f, dur).split(", ").map((x) => x.split("L ").map(Number)), giu = new Set([0, m.length - 1]);
  const chia = (a, b) => { let tot = du, c = -1; for (let i = a + 1; i < b; i++) { const e = Math.abs(m[i][1] - m[a][1] - ((m[b][1] - m[a][1]) * (m[i][0] - m[a][0])) / (m[b][0] - m[a][0])); if (e > tot) { tot = e; c = i; } } if (c > 0) { giu.add(c); chia(a, c); chia(c, b); } };
  chia(0, m.length - 1);
  return [...giu].sort((a, b) => a - b).map((i) => `${m[i][0].toFixed(1)}L ${m[i][1]}`).join(", ");
};
// Chấm gắn lò xo, chỉ chạy thẳng góc với hàng của nó khi mép tấm tới sát (khe 0,9, trừ hao lúc đổi dáng), văng theo tốc độ bị đẩy (tối đa hat mỗi ms) rồi bật về.
const hatBat = (dur, ten, hinh, { w, z, hat = 0.1, sai }) => {
  const D = ten.map((n) => { const o = choCham(n), x = o[0] - 12, y = o[1] - 12, m = Math.max(Math.abs(x), Math.abs(y)); return { n, o, h: [x, y].map((u) => (Math.abs(u) > m - 0.01 ? Math.sign(u) : 0)), p: 0, v: 0, g: [0] }; }), N = Math.ceil(dur);
  for (let t = 1; t <= N; t++) {
    const H = hinh(t);
    for (const d of D) {
      d.v += -w * w * d.p - 2 * z * w * d.v; d.p += d.v;
      const sau = 3.1 - Math.min(...H.map(([x, y]) => Math.hypot(d.o[0] + d.p * d.h[0] - x, d.o[1] + d.p * d.h[1] - y)));
      if (sau > 0) { d.p += sau; d.v = Math.max(d.v, Math.min(sau, hat)); d.dong = true; }
      d.g.push(d.p);
    }
  }
  const g = (d, i) => gonMoc((t) => +(d.g[Math.min(N, Math.round(t))] * d.h[i] * Math.min(1, (dur - t) / (dur * 0.1))).toFixed(2), dur, sai);
  return Object.fromEntries(D.filter((d) => d.dong).map((d) => [d.n, { o: d.o.join(" "), ...(d.h[0] ? { tx: g(d, 0) } : {}), ...(d.h[1] ? { ty: g(d, 1) } : {}) }]));
};
const VIEN = ["c00", "c10", "c20", "c30", "c40", "c01", "c41", "c02", "c42", "c03", "c43", "c04", "c14", "c24", "c34", "c44"];
const DOI = { c30: "c10", c34: "c14", c03: "c01", c43: "c41" }; // hai chấm đối xứng hai bên giữa hàng luôn đi như nhau
/** co: mốc cỡ (0 nghỉ, 1 căng hết); nua: nửa cạnh lúc căng; phong: độ phồng cạnh; bo: góc bo lúc căng; xoay: mốc lắc, phải về 0 trước khi chạm chấm. */
export const caNoc = (dur, { co, nua, phong, bo, xoay, loXo, nac = 0.13 }) => {
  const f = doc("tx", co, dur), hinh = ([k], diem, bo0 = 1.0907) => { const h = 3 + (nua - 3) * k, d = Math.max(0, k), a = d * phong; return tamPhong([12 - h, 12 - h, 12 + h, 12 + h], Math.min(h * 0.8, bo0 + (bo - bo0) * d), [a, a, a, a], k ? 1 : 4, diem); };
  const P = dangNe(dur, "o", (t) => [f(t)], [nac], { up: "ca", tranh: [xoay] }), C = hatBat(dur, VIEN.filter((n) => !DOI[n]), (t) => hinh([f(t + 10)], true), loXo);
  return { spec: spec(dur, { ca: { o: "12 12", r: xoay }, ...P.bp, ...C }, { tron: true }), ve: { ...bonKieu(P, (v) => hinh(v), VIEN, C, DOI), "fill-duo": bonKieu(P, (v) => hinh(v, false, 1.3333), VIEN, C, DOI)["fill-duo"] } }; // hình gốc Fill Duo bo góc to hơn ba kiểu kia
};
export default {
  y: "Cá nóc giữa vòng vây: ô ở chính giữa hóp nhỏ mình lại, rồi phồng phắt lên tròn căng, hích bật cả bốn hàng chấm vây quanh ra ngoài đều nhau, trừng một nhịp, rồi xì hơi xẹp về đúng giữa, chấm khép lại thành hàng",
  ...caNoc(900, { co: `140S -.28, 175L -.28, ${roi(175, -.28, 335, 1)}, 415L 1, 610S -.12, 760S 0`, nua: 5.8, phong: 20, bo: 2.8, xoay: "140S -9, 175L -9, 290S 0, 500L 0, 620S 4, 770S 0", loXo: { w: 0.026, z: 0.45 } }),
};
