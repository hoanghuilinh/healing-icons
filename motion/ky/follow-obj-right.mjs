import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { doc } from "../ky-td/_td.mjs";
import { hinhTheo, veVat } from "./follow-obj-down.mjs";
import { noi } from "./follow-obj-up.mjs";
export const H = hinhTheo([1, 0]);
// Tấm rụt ngắn lại THẬT bằng toạ độ (nét luôn dày 2): mỗi khung hình một hình, thay nhau bằng op. dai: chiều dài tấm, day: bề dày, x: mép gần mũi tên dời đi.
const so = (n) => +n.toFixed(2), N = { dai: 16.67, day: 4, x: 0 };
const nac = (dur, moc) => {
  const F = Object.fromEntries(Object.entries(moc).map(([k, m]) => [k, doc("tx", m, dur)])), n = Math.round(dur * 0.06), g = dur / n, M = new Map();
  let cu = null;
  for (let i = 0; i <= n; i++) {
    const h = i < n ? { dai: Math.round((16.6667 + F.dai(i * g)) * 5) / 5, day: Math.round((4 + F.day(i * g)) * 10) / 10, x: Math.round(F.x(i * g) * 10) / 10 } : N;
    const yen = Math.abs(h.dai - 16.6667) < 0.11 && Math.abs(h.day - 4) < 0.06 && !h.x, k = yen ? "vyen" : `v${Math.round(h.dai * 10)}x${Math.round(h.day * 10)}x${Math.round(h.x * 10)}`.replace("-", "m");
    if (k !== cu) { const t = i ? +((i - 1) * g + 4).toFixed(1) : 0; if (cu) M.get(cu).luc.at(-1)[1] = t; if (!M.has(k)) M.set(k, { h, luc: [] }); M.get(k).luc.push([t, dur]); cu = k; }
  }
  return [...M];
};
const op = (dur, luc) => (luc[0][0] ? "0L 0, " : "") + luc.map(([x, y]) => `${x ? `${x}L 0, ${x + 1}L 1` : "0L 1"}${y < dur ? `, ${y}L 1, ${y + 1}L 0` : ""}`).join(", ");
/** Tên và tấm ốc sên. moc: { dai, day, x } là phần thêm vào so với lúc nghỉ. Trả về { spec, ve }. */
export const ocSen = (dur, ten, moc) => {
  const K = nac(dur, moc), T = H.ten, [cx] = H.vat.tam;
  const d = ({ dai, day, x }, no) => { const b = Math.min(1.3333 + no, 2.6), w = day + 2 * no - 2 * b, h = dai + 2 * no - 2 * b, a = `${so(b)} ${so(b)} 0 0 1 `, B = so(b); return `M${so(cx - 2 + x - no + b)} ${so(12 - dai / 2 - no)}h${so(w)}a${a}${B} ${B}v${so(h)}a${a}-${B} ${B}h${so(-w)}a${a}-${B}-${B}v${so(-h)}a${a}${B}-${B}Z`; };
  // Thuộc tính chung đặt ở nhóm cho nhẹ.
  const loat = (no) => K.filter(([k]) => k !== "vyen").map(([k, { h }]) => `<path data-part="${k}" ${AN} d="${d(h, no)}"/>`).join("");
  const nghi = (ve, no) => veVat(H, (p, q) => ve("vyen", q), { no });
  const nv = nghi((p, q) => net(p, q), 0) + `<g data-lop="" fill="none" stroke="currentColor" stroke-width="2">${loat(0)}</g>`;
  const to = (c, no) => nghi((p, q) => mang(p, q, c), no) + `<g data-lop="" ${c === 2 ? 'data-color="color-2" style="fill:var(--hi-c2,currentColor)"' : 'fill="currentColor"'}>${loat(no)}</g>`;
  return {
    spec: spec(dur, { ...tenKeo(dur, T, ten), ...Object.fromEntries(K.map(([k, { luc }]) => [k, { o: H.vat.tam.join(" "), op: op(dur, luc) }])) }, { tron: true }),
    ve: noi({ outline: nv + veTen(T, 2), "outline-duo": mo(0.3, to(2, 0)) + nv + veTen(T, 1), fill: to(1, 1) + veTen(T, 2), "fill-duo": mo(0.4, to(2, 1)) + veTen(T, 1) }, T),
  };
};
const DUR = 940;
export default {
  y: "Tấm chắn là con ốc sên: mũi tên rụt lại rồi chọc khẽ vào sườn, ốc giật mình rụt phắt hai đầu thành một cục tròn lẳn, mũi tên giật nẩy lùi ra xoè cánh, ốc ló dần hai đầu thăm dò rồi vươn dài trở lại",
  ...ocSen(DUR, {
    mui: "160S -2.2, 190L -2.2, 280F 1.75, 305L 1.75, 400O -2.4, 520L -2.4, 760G 0", duoi: "160S -.8, 195L -.8, 295F 1.5, 310L 1.5, 415O -.9, 520L -.9, 770G 0", cup: "190L 0, 275F 10, 305L 10, 395O -16, 520L -16, 700G 0",
  }, { dai: "282L 0, 375O -9.4, 480L -9.4, 570S -7.6, 700G 1.2, 830S 0", day: "282L 0, 375O 1.8, 480L 1.8, 570S 1.5, 700G -.2, 830S 0", x: "282L 0, 375O .2, 480L .2, 700G 0" }),
};
