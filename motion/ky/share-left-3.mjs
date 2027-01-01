import { spec, net, mang, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
// ===== Dùng chung (share-right-3, share-left-2, share-right-2): mũi tên rỗng đuôi cong, đầu cứng, thân uốn như sống lưng. Mỗi khung hình hiện một nấc vẽ sẵn nên nét luôn dày 2 =====
const so = (n) => +n.toFixed(1), RAD = Math.PI / 180, BUOC = 32;
/** Viết đường bằng bước tương đối, một số lẻ, cho nhẹ (làm tròn theo toạ độ thật nên không dồn sai số). D: [chữ, điểm, điểm...]. */
export const duongGon = (D) => {
  let q = [0, 0];
  return D.map(([k, ...V]) => {
    if (k === "Z") return "Z";
    const W = V.map((v) => v.map(so)), s = W.flatMap((v) => [v[0] - q[0], v[1] - q[1]]).map((x) => `${so(x)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
    q = W.at(-1); return (k === "M" ? "M" : k.toLowerCase()) + s;
  }).join("");
};
const bac3 = (P, t) => [0, 1].map((i) => (1 - t) ** 3 * P[0][i] + 3 * (1 - t) ** 2 * t * P[1][i] + 3 * (1 - t) * t * t * P[2][i] + t ** 3 * P[3][i]);
const quay = ([x, y], g) => { const c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [x * c - y * s, x * s + y * c]; };
/** Hai mép thân sau khi uốn: [điểm, đạo hàm] ở mỗi nút. Dáng [g1, g2, co]: lưng giữa thân và chót đuôi vểnh lên bao nhiêu độ (âm là quặp xuống), thân dài bao nhiêu lần. */
const uon = (H, [g1, g2, co], nut) => {
  const A = [H.co[0], H.co[1]], B = [H.co[0], H.co[2]], E = H.duoi, T = [A, [E[0], A[1]], E, E], D = [B, [H.lung, B[1]], E, E];
  const M = [], N = []; for (let i = 0; i <= BUOC; i++) { const a = bac3(T, i / BUOC), b = bac3(D, i / BUOC); M.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); N.push([(b[0] - a[0]) / 2, (b[1] - a[1]) / 2]); }
  const S = [0]; for (let i = 1; i <= BUOC; i++) S.push(S[i - 1] + Math.hypot(M[i][0] - M[i - 1][0], M[i][1] - M[i - 1][1]));
  const goc = (i) => { const u = S[i] / S[BUOC]; return -(u < 0 ? 0 : g1 * 4 * u * (1 - u) + g2 * u * (2 * u - 1)); };
  let p = M[0]; const tren = [], duoi = [];
  for (let i = 0; i <= BUOC; i++) {
    if (i) { const v = quay([M[i][0] - M[i - 1][0], M[i][1] - M[i - 1][1]], (goc(i) + goc(i - 1)) / 2); p = [p[0] + v[0] * co, p[1] + v[1] * co]; }
    const n = quay(N[i], goc(i)); tren.push([p[0] - n[0], p[1] - n[1]]); duoi.push([p[0] + n[0], p[1] + n[1]]);
  }
  const dh = (Q, i) => { const a = Math.max(0, i - 1), b = Math.min(BUOC, i + 1), f = BUOC / (b - a); return i === 0 ? [0, 1].map((k) => (-3 * Q[0][k] + 4 * Q[1][k] - Q[2][k]) * (BUOC / 2)) : i === BUOC ? [0, 0] : [0, 1].map((k) => (Q[b][k] - Q[a][k]) * f); };
  return [tren, duoi].map((Q) => nut.map((t) => { const i = Math.round(t * BUOC); return [Q[i], dh(Q, i)]; }));
};
/** Dời mốc đổi nấc của gomNac sớm 2,6 ms, về chỗ không khung nào của màn 75 đến 240 Hz rơi vào: nấc cách nhau xa mà cùng hiện thì thấy hai bóng. */
export const somHon = (parts, dur) => {
  const M = []; for (let i = 1; i <= dur * 0.06; i++) { const a = mocDoi(i + 0.155, dur), b = mocDoi(i, dur) - 0.15; for (const [d, e] of [[-0.4, -0.45], [0, 0], [0.2, 0.1], [0.6, 0.55]]) M.push([a + d, b + e]); }
  const doi = (s) => s.replace(/(^|, )([\d.]+)L/g, (x, p, t) => { const m = +t ? M.find(([a]) => Math.abs(a - t) < 0.01) : 0; return m ? `${p}${+m[1].toFixed(3)}L` : x; });
  return Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, v.op ? { ...v, op: doi(v.op) } : v]));
};
const NUT = [0, 0.5, 1];
/** Đường viền của một dáng. h = -1: soi gương, mũi chỉ sang phải. */
export const thanUon = (k, H, h = 1) => {
  const [T, D] = uon(H, k, NUT), X = ([x, y]) => [h > 0 ? x : 24 - x, y], W = H.co[0], ra = [["M", [W, H.co[1]]], ["L", [W, H.canh[0]]], ["L", H.mui], ["L", [W, H.canh[1]]], ["L", [W, H.co[2]]]];
  for (let i = 1; i < NUT.length; i++) { const f = (NUT[i] - NUT[i - 1]) / 3, [p, u] = D[i - 1], [q, v] = D[i]; ra.push(["C", [p[0] + u[0] * f, p[1] + u[1] * f], [q[0] - v[0] * f, q[1] - v[1] * f], q]); }
  for (let i = NUT.length - 1; i > 0; i--) { const f = (NUT[i] - NUT[i - 1]) / 3, [p, u] = T[i], [q, v] = T[i - 1]; ra.push(["C", [p[0] - u[0] * f, p[1] - u[1] * f], [q[0] + v[0] * f, q[1] + v[1] * f], q]); }
  return duongGon([...ra.map(([c, ...V]) => [c, ...V.map(X)]), ["Z"]]);
};
/** Các nấc uốn của thân. moc: { lung, duoi: dãy mốc độ vểnh giữa thân, chót đuôi; co: dài thêm mấy phần (nghỉ là 0) }; up: bộ phận mang. Trả { nac, parts }, bộ phận tên "u0", "u1"..., hình nghỉ "uy". */
export const nacUon = (dur, H, { lung, duoi, co }, up, sai = 0.35, yen = 0.12) => {
  const f = [lung, duoi, co].map((m) => (m ? doc("tx", m, dur) : () => 0)), at = (t) => [f[0](t), f[1](t), 1 + f[2](t)], diem = (k) => uon(H, k, NUT).flat().map((x) => x[0]), nho = new Map();
  const D = (k) => { const s = k.join(); if (!nho.has(s)) nho.set(s, diem(k)); return nho.get(s); };
  const Z = gomNac(dur, at, [0, 0, 1], (p, q) => { const a = D(p), b = D(q); return Math.max(...a.map((v, i) => Math.hypot(v[0] - b[i][0], v[1] - b[i][1]))); }, "u", sai, yen);
  return { nac: Z.nac, parts: Object.fromEntries(Object.entries(somHon(Z.parts, dur)).map(([k, v]) => [k, { ...v, ...(up ? { up } : {}) }])) };
};
/** Bốn kiểu vẽ của mũi: G là đường gốc { vien, nen, to, duo }, c là màu ở Outline và Fill. */
export const veUon = (nac, H, G, h = 1, c = 1) => {
  const dong = (m) => netNac(nac, "u", (k) => thanUon(k, H, h), m), dac = (m) => dong(m).replace('fill="none"', `fill="${m === 2 ? "var(--hi-c2,currentColor)" : "currentColor"}"`);
  return {
    outline: net("uy", G.vien, c) + dong(c), "outline-duo": mang("uy", G.nen, 2, 'opacity=".3"') + net("uy", G.vien) + dong(1).replace('fill="none"', 'style="fill:var(--hi-c2,currentColor)" fill-opacity=".3"'),
    fill: mang("uy", G.to, c) + (c === 2 ? dac(2).replace(/fill="var[^"]*" /, "").replace('style="', 'style="fill:var(--hi-c2,currentColor);') : dac(1)), "fill-duo": mang("uy", G.duo) + dac(1),
  };
};
// ===== share-left-3 =====
export const HINH = { co: [11, 8.6667, 14], canh: [3.6667, 19], mui: [2.3333, 11.2227], duoi: [21.6667, 19], lung: 18 };
export const GOC = {
  vien: "M11 8.6667V3.6667L2.3333 11.2227l8.6667 7.7773v-5c7 0 10.6667 5 10.6667 5 0 0 0-10.3333-10.6667-10.3333Z",
  nen: "M11 8.6667V3.6667L2.3333 11.2227 11 19V14C18 14 21.6667 19 21.6667 19 21.6667 19 21.6667 8.6667 11 8.6667Z",
  to: "M12 7.696V3.6667c0-.392-.2293-.748-.5853-.9107-.3573-.1613-.776-.1027-1.0707.156L1.676 10.468c-.216.188-.3413.46-.3427.7467s.1187.56.332.7507l8.6667 7.7773c.2947.264.716.3293 1.076.1693.36-.1613.592-.5187.592-.9133v-3.964c5.728.424 8.7293 4.38 8.86 4.5547.192.2613.4947.4093.8067.4093.104 0 .2093-.016.3107-.0493.4107-.1347.6893-.5187.6893-.9507 0-.1107-.1267-10.6747-10.6667-11.304Z",
  duo: "M12 7.6959V3.6666C12 3.2746 11.7707 2.9186 11.4147 2.7559 11.0573 2.5946 10.6387 2.6532 10.344 2.9119L1.676 10.4679C1.46 10.6559 1.3347 10.9279 1.3333 11.2146 1.332 11.5013 1.452 11.7746 1.6653 11.9653L10.332 19.7427C10.6267 20.0067 11.048 20.0719 11.408 19.9119 11.768 19.7505 12 19.3933 12 18.9987V15.0345C17.728 15.4585 20.7293 19.4147 20.86 19.5893 21.052 19.8507 21.3547 19.9987 21.6667 19.9987 21.7707 19.9987 21.876 19.9827 21.9773 19.9493 22.388 19.8147 22.6667 19.4307 22.6667 18.9987 22.6667 18.888 22.54 8.3252 12 7.6959Z",
};
/** ca: kênh của cả mình cá (dời, xoay quanh gáy); than: như nacUon. */
export const boi = (dur, { ca, than }, H = HINH, h = 1, sai, yen) => {
  const N = nacUon(dur, H, than, "ca", sai, yen);
  return { nac: N.nac, spec: spec(dur, { ca: gon({ o: `${h > 0 ? 12 : 12} 11.3333`, ...ca }), ...N.parts }, { tron: true }) };
};
const DUR = 900, B = boi(DUR, {
  ca: { tx: "183.333S -.3, 250L -.3, 400S -.9, 483.333L -.9, 700S .3, 850S 0", ty: "183.333S 1.6, 250L 1.6, 400S -.4, 700S 0", r: "183.333S 18, 250L 18, 366.667S -13, 433.333L -13, 600S 5, 800S 0" },
  than: { lung: "183.333S 82, 250L 82, 350S -14, 433.333S 18, 600S -6, 783.333S 0", duoi: "183.333S 150, 250L 150, 383.333S -36, 433.333L -36, 600S 22, 800S 0", co: "66.667S -.18, 133.333L -.18, 200S 0, 233.333L 0, 300S -.2, 400S .03, 600S 0" },
}, HINH, 1, 0.42, 0.14);
export default {
  y: "Con cá giật mình: cả thân cuộn cong hình chữ C, đuôi vểnh tít lên lưng, khựng một nhịp rồi quất đuôi xuống bật duỗi thẳng lao sang trái, sóng uốn còn truyền ngược xuống chót đuôi rồi tắt",
  spec: B.spec, ve: veUon(B.nac, HINH, GOC),
};
