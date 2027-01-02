import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { boGoc } from "./merge-2.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
const s = (n) => +n.toFixed(2), RAD = Math.PI / 180, L = 5.185, CHAP = 1.45;
// ===== split: hai nhánh là đôi đũa. mo: nửa độ mở (nghỉ 5,6667; 0 là chập làm một), xa: hai đầu mũi vươn tới, ngua: hai đầu mũi vểnh ra ngoài (độ). =====
// Đang chập thì mỗi nhánh giữ một cánh ngoài nên hai nhánh ghép đúng thành một mũi tên; cánh trong mọc ra khi hở đủ chỗ.
const dang = (mo, xa, ngua) => {
  const h = mo < CHAP ? 0 : mo, X = 20.3333 + xa, e = Math.tan(ngua * RAD) * 3.2, w = Math.max(0, Math.min(1, (h - 1.5) / 3.6667));
  const nhanh = (k) => { const q = boGoc([[8, 12], [11.6667, 12 - k * h], [15.5, 12 - k * h]], [1.45], 99); return e ? `${q}C${s(17.5)} ${s(12 - k * h)} ${s(X - 1.6)} ${s(12 - k * (h + e - 1.6 * Math.tan(ngua * RAD)))} ${s(X)} ${s(12 - k * (h + e))}` : `${q}H${s(X)}`; };
  const mui = (k) => { const y = 12 - k * (h + e), c = (g, l) => `${s(X + l * Math.cos(g * RAD))} ${s(y - k * l * Math.sin(g * RAD))}`; return `M${c(135 + ngua, L)}L${s(X)} ${s(y)}` + (w > 0.12 ? `L${c(225 + ngua, L * w)}` : ""); };
  return { than: h ? `M2.3333 12H8${nhanh(1).slice(5)}M${nhanh(-1).slice(1)}` : `M2.3333 12H${s(X)}`, mui: mui(1) + mui(-1) };
};
// Viết lại đường bằng bước tương đối, hai số lẻ, cho nhẹ.
const nhe = (d) => {
  const gs = (n) => `${s(n)}`.replace(/^(-?)0\./, "$1."), noi = (V) => V.map(gs).reduce((a, b) => a + (a && b[0] !== "-" ? " " : "") + b, "");
  let x = 0, y = 0, dau = true;
  return d.replace(/([MLHCA])([^MLHCA]*)/g, (_, k, v) => {
    const n = v.trim().split(/[ ,]+/).map(Number), X = s(k === "H" ? n[0] : n.at(-2)), Y = s(k === "H" ? y : n.at(-1)), g = k === "A" ? `a${gs(n[0])} ${gs(n[1])} 0 0${n[4]}${noi([X - x, Y - y])}` : k === "H" ? `h${gs(X - x)}` : (dau ? k : k.toLowerCase()) + noi(n.map((q, i) => (dau ? q : q - (i % 2 ? y : x))));
    x = X; y = Y; dau = false; return g;
  });
};
/** Mốc viết bằng số khung 60 Hz. root: kênh cả hình; sai: gom nấc thô tới đâu. */
const tachDua = (dur, { mo, xa, ngua, sai = 0.36 }) => {
  const [M, X, N] = [mo, xa, ngua].map((m) => doc("tx", k60(m), dur));
  return gomNac(dur, (t) => [M(t), X(t), N(t)], [0, 0, 0], (p, q) => { const h = (v) => (5.6667 + v[0] < CHAP ? 0 : 5.6667 + v[0]); return Math.max(Math.abs(h(p) - h(q)), Math.abs(p[1] - q[1]), 0.1 * Math.abs(p[2] - q[2])); }, "n", sai, 0.12);
};
export const dungDua = (dur, k) => { const Z = tachDua(dur, k); return { nac: Z.nac, spec: spec(dur, { ...(k.root ? { root: Object.fromEntries(Object.entries(k.root).map(([a, v]) => [a, a === "o" ? v : k60(v)])) } : {}), ...Z.parts }, { tron: true }) }; };
const TO = "M13.1173 7.3333H20.3333V5.3333H13.1173C11.868 5.3333 10.7173 5.96 10.0387 7.008L7.456 11H2.3333C1.7813 11 1.3333 11.448 1.3333 12 1.3333 12.552 1.7813 13 2.3333 13H7.456L10.0387 16.992C10.7173 18.0413 11.868 18.6667 13.1173 18.6667H20.3333V16.6667H13.1173C12.5493 16.6667 12.0267 16.3827 11.7187 15.9053L9.192 12 11.7187 8.0947C12.0267 7.6187 12.5507 7.3333 13.1173 7.3333Z", MUI = "M16.6667 22.3333C16.4107 22.3333 16.1547 22.2361 15.96 22.0401 15.5693 21.6495 15.5693 21.016 15.96 20.6253L18.92 17.6653 15.96 14.7055C15.5693 14.3148 15.5693 13.6813 15.96 13.2907 16.3507 12.9001 16.984 12.9001 17.3747 13.2907L21.0413 16.9573C21.432 17.348 21.432 17.9815 21.0413 18.3721L17.3747 22.0388C17.18 22.2335 16.924 22.332 16.668 22.332ZM16.6667 11C16.4107 11 16.1547 10.9027 15.96 10.7067 15.5693 10.3161 15.5693 9.6827 15.96 9.292L18.92 6.3321 15.96 3.3721C15.5693 2.9814 15.5693 2.3481 15.96 1.9574 16.3507 1.5667 16.984 1.5667 17.3747 1.9574L21.0413 5.6241C21.432 6.0147 21.432 6.6481 21.0413 7.0388L17.3747 10.7054C17.18 10.9001 16.924 10.9987 16.668 10.9987Z";
const NGHI = "M8 12l2.8787 4.4493c.492.76 1.3347 1.2173 2.2387 1.2173h7.216M8 12l2.8787-4.4493c.492-.76 1.3347-1.2173 2.2387-1.2173h7.216M2.3333 12H8", HAI = "M16.6667 14 20.3333 17.6667 16.6667 21.3333M16.6667 2.6667 20.3333 6.3333 16.6667 10";
/** Ghép bốn style từ các nấc: than(k), mui(k) là đường vẽ của nấc k; nghi: [thân nét, mũi nét, thân tô, mũi tô] lúc nghỉ. */
export const veHaiNhanh = (nac, ve, [tn, mn, tt, mt]) => {
  const D = nac.map((k) => { const { than: a, mui: b } = ve(k); return { than: nhe(a), mui: nhe(b) }; }), I = D.map((_, i) => i), than = (c) => netNac(I, "n", (i) => D[i].than, c), mui = (c) => netNac(I, "n", (i) => D[i].mui, c);
  return {
    outline: net("ny", tn, 2) + than(2) + net("ny", mn) + mui(1), "outline-duo": net("ny", tn) + net("ny", mn) + netNac(I, "n", (i) => D[i].than + D[i].mui),
    fill: mang("ny", tt, 2) + than(2) + mang("ny", mt) + mui(1), "fill-duo": mo(0.4, mang("ny", tt, 2), than(2)) + mang("ny", mt) + mui(1),
  };
};
export const veDua = (nac) => veHaiNhanh(nac, ([m, x, n]) => dang(5.6667 + m, x, n), [NGHI, HAI, TO, MUI]);
const B = dungDua(950, {
  mo: "10F -5.6667, 26L -5.6667, 31O .75, 37L .75, 45S -.5, 53S 0", xa: "10F -1, 14S -2, 25L -2, 30O 1.2, 37L 1.2, 47S -.3, 54S 0", ngua: "26L 0, 32O 16, 37L 16, 46S -3, 53S 0",
  root: { o: "2.3333 12", r: "13L 0, 15S 1.6, 17S -1.9, 19S 2.2, 21S -2.4, 23S 2.4, 25S 0" },
});
export default {
  y: "Tách đũa: hai nhánh chập lại thành một mũi tên thẳng, bị bẻ rung bần bật, rồi tách phắt ra hai bên, hai đầu vểnh quá đà, khép lại một chút rồi về chỗ",
  spec: B.spec, ve: veDua(B.nac),
};
