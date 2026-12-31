import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
/* Máy bay giấy khép mở cánh được mà nét luôn dày 2: mỗi cánh gồm nửa mũi, mép trước, góc cánh, mép sau (chỉ quay và dài ngắn dọc chính nó) và mảng ruột (kéo xiên theo ba đỉnh mũi, góc cánh, khe đuôi).
 * Đường viền viết theo thứ tự: M (cánh 1) mũi, L góc cánh 1, C bo góc, L khe đuôi, L góc cánh 2, C bo góc, L mũi (cánh 2), C bo mũi Z. */
const s2 = (p) => p.map((v) => +v.toFixed(5)).join(" "), giua = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], hieu = (a, b) => [a[0] - b[0], a[1] - b[1]], goc = ([x, y]) => Math.atan2(y, x), gon = (g) => Math.atan2(Math.sin(g), Math.cos(g));
/** Đọc hình máy bay từ đường viền. */
export const docMay = (VIEN) => {
  const n = VIEN.match(/-?[\d.]+/g).map(Number), P = Array.from({ length: n.length / 2 }, (_, i) => [n[2 * i], n[2 * i + 1]]);
  const [a1, b1, u1, v1, d1, C, d2, v2, u2, b2, a2, x2, x1] = P, chop = giua(giua(giua(a1, x1), giua(x1, x2)), giua(giua(x1, x2), giua(x2, a2)));
  const mui = (a, x, y) => { const p = giua(a, x), q = giua(p, giua(x, y)); return `M${s2(chop)}C${s2(q)} ${s2(p)} ${s2(a)}`; };
  const canh = (a, b, u, v, d, m) => ({ a, b, d, T: giua(giua(giua(b, u), giua(u, v)), giua(giua(u, v), giua(v, d))), mui: m, bo: `M${s2(b)}C${s2(u)} ${s2(v)} ${s2(d)}` });
  return { VIEN, chop, C, k: [canh(a1, b1, u1, v1, d1, mui(a1, x1, x2)), canh(a2, b2, u2, v2, d2, mui(a2, x2, x1))] };
};
/** Bộ phận của máy bay. than: chuyển động cả máy bay; f(t): { w: [cánh 1, cánh 2] bề rộng cánh (1 là nghỉ), q: [,] góc cánh lùi về đuôi mấy đơn vị, c: khe đuôi lùi mấy đơn vị, h: bề rộng rãnh gấp của Fill }. spec phải có { tron: true }. */
export const mayGiay = (dur, G, than, f) => {
  const op = yenDong(dur), O = G.chop, dC = hieu(G.C, O), L = Math.hypot(...dC), e = [dC[0] / L, dC[1] / L], n = [-e[1], e[0]];
  const tr = (p) => { const [x, y] = hieu(p, O); return [x * e[0] + y * e[1], x * n[0] + y * n[1]]; }, ra = (a, b) => [O[0] + a * e[0] + b * n[0], O[1] + a * e[1] + b * n[1]];
  const F = (t) => ({ w: [1, 1], q: [0, 0], c: 0, h: 1, ...f(t) });
  // Ma trận trong hệ trục máy bay (dọc, ngang) đổi ra hệ khung.
  const theoTruc = (A, B, C, D) => { const m = (x, y) => [x * e[0] + y * n[0], x * e[1] + y * n[1]], cot = (vx, vy) => { const p = vx * e[0] + vy * e[1], q = vx * n[0] + vy * n[1]; return m(A * p + C * q, B * p + D * q); }, [a, b] = cot(1, 0), [c, d] = cot(0, 1); return tach(a, b, c, d); };
  const canh = (i) => {
    const K = G.k[i], [aT, bT] = tr(K.T);
    const dang = (t) => {
      const s = F(t), T = ra(aT + s.q[i], bT * s.w[i]), C = ra(L + s.c, 0), gL = gon(goc(hieu(T, O)) - goc(hieu(K.T, O))), gT = gon(goc(hieu(C, T)) - goc(hieu(G.C, K.T))), g = (gL + gT) / 2;
      const q = (p, o, o2, r) => { const [x, y] = hieu(p, o); return [o2[0] + x * Math.cos(r) - y * Math.sin(r), o2[1] + x * Math.sin(r) + y * Math.cos(r)]; };
      return { s, T, C, gL, g, a: q(K.a, O, O, gL * 0.7), b: q(K.b, K.T, T, g), d: q(K.d, K.T, T, g) };
    };
    const doan = (p, q, lay) => khung(dur, s2(p), "than", (t) => {
      const [P, Q] = lay(dang(t)), v = hieu(q, p), V = hieu(Q, P), k = Math.hypot(...V) / Math.hypot(...v), r = goc(V) - goc(v), u = [Math.cos(goc(v)), Math.sin(goc(v))], a = 1 + (k - 1) * u[0] ** 2, b = (k - 1) * u[0] * u[1], d = 1 + (k - 1) * u[1] ** 2, c = Math.cos(r), z = Math.sin(r);
      const m = tach(c * a - z * b, z * a + c * b, c * b - z * d, z * b + c * d);
      return { tx: P[0] - p[0], ty: P[1] - p[1], ...m };
    });
    const D = 180 / Math.PI, j = i + 1, dong = (x) => ({ ...x, op: op.dong });
    return {
      [`n${j}`]: dong(khung(dur, s2(O), "than", (t) => ({ r: dang(t).gL * 0.7 * D }))),
      [`l${j}`]: dong(doan(K.a, K.b, (x) => [x.a, x.b])),
      [`g${j}`]: dong(khung(dur, s2(K.T), "than", (t) => { const x = dang(t); return { tx: x.T[0] - K.T[0], ty: x.T[1] - K.T[1], r: x.g * D }; })),
      [`t${j}`]: dong(doan(K.d, G.C, (x) => [x.d, x.C])),
      ...Object.fromEntries([["m", 1], ["x", 0]].map(([p, co]) => [`${p}${j}`, (co ? dong : (x) => x)(khung(dur, s2(O), "than", (t) => { const { s } = dang(t), ka = (L + s.c) / L; return theoTruc(ka, 0, (aT + s.q[i] - aT * ka) / bT, s.w[i]); }))])),
    };
  };
  const nep = (rong) => khung(dur, s2(O), "than", (t) => { const s = F(t); return theoTruc((L + s.c) / L, 0, 0, rong ? s.h : 1); });
  return { than, yen: { o: than.o, up: "than", op: op.yen }, ...canh(0), ...canh(1), gap: { ...nep(0), op: op.dong }, khe: nep(1) };
};
const CANH = [0, 1];
/** Viền động của cánh i (0, 1). */
export const vienCanh = (G, i, c = 1) => { const K = G.k[i], j = i + 1; return net(`l${j}`, `M${s2(K.a)}L${s2(K.b)}`, c, AN) + net(`t${j}`, `M${s2(K.d)}L${s2(G.C)}`, c, AN) + net(`n${j}`, K.mui, c, AN) + net(`g${j}`, K.bo, c, AN); };
/** Ruột của cánh i, lấn sang bên kia nếp gấp (0,7 ở mũi, 1,3 ở khe đuôi) để không hở sọc. */
export const ruotCanh = (G, i, c = 1) => { const K = G.k[i], v = hieu(G.C, G.chop), l = Math.hypot(...v), p = [-v[1] / l, v[0] / l], z = Math.sign(hieu(K.T, G.chop)[0] * p[0] + hieu(K.T, G.chop)[1] * p[1]), len = ([x, y], k) => [x - p[0] * z * k, y - p[1] * z * k]; return mang(`m${i + 1}`, `M${s2(G.chop)}L${s2(K.a)}L${s2(K.b)}L${s2(K.T)}L${s2(K.d)}L${s2(G.C)}L${s2(len(G.C, 1.3))}L${s2(len(G.chop, 0.7))}Z`, c, AN); };
/** Cả máy bay đặc (hay một cánh). */
export const dac = (G, c = 1, ds = CANH) => ds.map((i) => ruotCanh(G, i, c) + vienCanh(G, i, c)).join("");
const ranh = (d) => `<path data-part="khe" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
/** Nửa mặt phẳng bên kia nếp gấp (của cánh khác cánh i), để cánh đậm Fill Duo dừng đúng nếp. */
const nua = (G, i) => { const v = hieu(G.C, G.chop), l = Math.hypot(...v), e = [v[0] / l, v[1] / l], n = [-e[1], e[0]], T = hieu(G.k[1 - i].T, G.chop), z = 20 * Math.sign(T[0] * n[0] + T[1] * n[1]), q = (a, b) => s2([G.chop[0] + a * e[0] + b * n[0], G.chop[1] + a * e[1] + b * n[1]]); return den("than", `M${q(-6, 0)}L${q(26, 0)}L${q(26, z)}L${q(-6, z)}Z`); };
/** Bốn style. gap: nếp gấp; khoi: Fill gốc; ran: rãnh Fill (đường giữa rãnh, kéo quá đuôi); dam, nhat: hai mảng Fill Duo gốc; toi: cánh đậm (0 hoặc 1). */
export const veMay = (G, { gap, khoi, ran, dam, nhat, toi = 0 }) => {
  const nep = (c) => net("yen", gap, c) + net("gap", gap, c, AN), vien = net("yen", G.VIEN) + vienCanh(G, 0) + vienCanh(G, 1);
  return {
    outline: nep(2) + vien,
    "outline-duo": mo(0.3, mang("yen", G.VIEN, 2), ruotCanh(G, 0, 2), ruotCanh(G, 1, 2)) + nep(1) + vien,
    fill: mang("yen", khoi) + khoet(ranh(ran), dac(G)),
    "fill-duo": mo(0.4, mang("yen", nhat, 2), dac(G, 2, [1 - toi])) + mang("yen", dam) + khoet(nua(G, toi), dac(G, 1, [toi])),
  };
};
/** Nghiêng cánh khi lượn: hai cánh hơi vểnh nên nghiêng phi độ thì một cánh hẹp lại, cánh kia xoè ra. Dương là cánh 1 hẹp lại. */
export const nghieng = (phi, venh = 24) => { const D = Math.PI / 180, c = Math.cos(venh * D); return [Math.cos((phi + venh) * D) / c, Math.cos((phi - venh) * D) / c]; };

export const MAY = docMay("M21.2627 3.64L15.724 20.8707C15.5347 21.4613 14.7333 21.5493 14.4213 21.012L10.2093 13.7907L2.988 9.5787C2.452 9.2653 2.5386 8.4653 3.1293 8.276L20.36 2.7373C20.916 2.5587 21.4413 3.084 21.2627 3.64Z");
const DUR = 960;
const PHI = doc("r", "165S -20, 190L -20, 420S 36, 470L 36, 700S -12, 870S 0", DUR), DUOI = doc("r", "165S .3, 420S -.9, 480L -.9, 700S .3, 870S 0", DUR);
export default {
  y: "Máy bay giấy chao cánh sang phải lấy đà rồi nghiêng hẳn cánh trái lượn gắt một đường vòng cung ngóc mũi lên trời, đổi cánh vòng trở lại, chao nhẹ rồi bay thẳng đúng hướng cũ",
  // Quay quanh tâm đường tròn đi qua mũi và hai góc cánh: dời tâm đó vào giữa khung thì quay bao nhiêu cũng vừa.
  spec: spec(DUR, mayGiay(DUR, MAY,
    { o: "13.6 10.4", tx: "165S -1.2, 420S .9, 480L .9, 700S -.4, 870S 0", ty: "165S .7, 420S 1.55, 480L 1.55, 700S .5, 870S 0", r: "165S 13, 190L 13, 420S -54, 470L -54, 700S 8, 870S 0" },
    (t) => { const w = nghieng(PHI(t)); return { w, c: DUOI(t), h: Math.min(1, ...w) ** 0.5 }; },
  ), { tron: true }),
  ve: veMay(MAY, {
    gap: "M21.084 2.916L10.2093 13.7907", ran: "M14.5607 9.4393L6 18",
    khoi: "m21.7933 2.2053c-.4587-.4587-1.1267-.6173-1.74-.42L2.8227 7.324c-.6547.2107-1.108.7653-1.1827 1.4493-.0747.6827.2493 1.3227.8427 1.668l6.1013 3.5587 5.2707-5.272c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-5.272 5.272 3.5587 6.1013c.3133.536.8667.852 1.476.852.064 0 .1293-.004.1947-.0107.6827-.0747 1.2387-.528 1.448-1.1813L22.2147 3.9467h0c.1973-.6173.036-1.284-.4213-1.7413Z",
    dam: "M9.4782 14.5219L13.5573 21.5155C14.3173 22.8221 16.2145 22.5599 16.6727 21.1873L22.2148 3.946C22.4224 3.2999 22.2192 2.6427 21.7939 2.2061L9.4782 14.5219Z",
    nhat: "M21.7939 2.2061C21.3688 1.7697 20.7219 1.5536 20.0412 1.7894L2.8233 7.324C1.4052 7.7793 1.2054 9.6949 2.4842 10.4425L9.4782 14.5219L21.7939 2.2061Z",
  }),
};
