import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { nhan } from "./pict-in-pict-bottom-left.mjs";
// ===== Mũi tên cong là con cá: thân ba đốt uốn được, vẽ liền nét theo nấc; khay là mặt nước: đáy võng, hai đầu gợn =====
const so = (n) => +n.toFixed(1), RAD = Math.PI / 180, DOT = [4.4506, 4.4506, 5.6667], DUOI = [9, 13.6667];
const KENH = ["x", "y", "nga", "c1", "c2", "c3", "dai"], NGHI = [0, 0, 0, 45, 45, 0, 1];
/** [x, y, nga, c1, c2, c3, dai]: đuôi dời x y, hướng ở đuôi nga độ (0 là thẳng lên, dương ngả phải), ba đốt uốn c1 c2 c3 độ, dài dai lần; hut: nét ngắn bớt ở đầu mũi cho chìm trong ngạnh. Trả các khớp, các cung và hướng ở đầu mũi. */
const ca = ([x, y, nga, c1, c2, c3, dai, hut = 0]) => {
  let p = [DUOI[0] + x, DUOI[1] + y], h = nga * RAD; const D = [p], R = [];
  [c1, c2, c3].forEach((c, i) => { const g = c * RAD * (i > 1 ? 1 - hut / DOT[2] : 1), l = DOT[i] * dai - (i > 1 ? hut : 0), k = h + g, w = Math.abs(g) < 1e-4 ? l : (2 * l * Math.sin(g / 2)) / g, m = (h + k) / 2; p = [p[0] + w * Math.sin(m), p[1] - w * Math.cos(m)]; h = k; D.push(p); R.push([Math.abs(g) < 0.03 ? 0 : l / Math.abs(g), g]); });
  return { D, R, mui: p, g: h / RAD };
};
// Số viết tương đối, một số lẻ, cho nhẹ (lệch nhiều nhất 0,05).
const P = (p) => p.map(so).join(" "), cap = (...V) => V.map((x) => `${so(x)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
/** Dây cung nối đuôi với đỉnh mũi: [giữa, góc]. Cả con cá dời và nghiêng theo dây cung này, nấc chỉ tả phần uốn so với nó, nên giữa hai nấc đuôi và đỉnh mũi vẫn đúng chỗ ở mọi tần số màn hình. */
const day = (k) => { const { D, mui: [u, v] } = ca(k), [x, y] = D[0]; return [[(x + u) / 2, (y + v) / 2], Math.atan2(v - y, u - x)]; }, [GIUA, GOC] = day(NGHI);
/** Đưa một điểm của dáng k về hệ của dây cung lúc nghỉ. */
const veDay = (k) => { const [[x, y], g] = day(k), c = Math.cos(GOC - g), s = Math.sin(GOC - g); return ([u, v]) => [GIUA[0] + (u - x) * c - (v - y) * s, GIUA[1] + (u - x) * s + (v - y) * c]; };
/** Ba điểm của ngạnh mũi: đầu cánh trên, đỉnh, đầu cánh dưới. Vẽ liền trong nấc thân nên ở màn hình nào mũi cũng dính đúng đầu thân. */
const baNganh = (k) => { const { mui: [x, y], g } = ca(k), c = 4.3333 * Math.cos(g * RAD - Math.PI / 2), s = 4.3333 * Math.sin(g * RAD - Math.PI / 2); return [[x - c + s, y - s - c], [x, y], [x - c - s, y - s + c]].map(veDay(k)); };
const nganh = (k) => { const [a, b, c] = baNganh(k).map((p) => p.map((v) => +v.toFixed(1))); return `M${a.join(" ")}l${cap(b[0] - a[0], b[1] - a[1], c[0] - b[0], c[1] - b[1])}`; };
const than = (k) => { const { D: D0, R } = ca([...k.slice(0, 6), k[6], 0.5]), D = D0.map(veDay(k)); let q = D[0].map(so); return `M${P(q)}` + R.map(([r, g], i) => { const [x, y] = q; q = D[i + 1].map(so); return r ? `a${cap(r, r)} 0 0 ${g > 0 ? 1 : 0} ${cap(q[0] - x, q[1] - y)}` : `l${cap(q[0] - x, q[1] - y)}`; }).join("") + nganh(k); };
// Khay: giữa đáy võng xuống bao nhiêu (âm là nhô lên) thì hai đầu vểnh, chụm theo bấy nhiêu lần.
const khay = ([vong]) => {
  const cuoi = -0.7 * vong, s = (vong * 1.3333) / 4.6667, c = Math.hypot(1, s), h = 1.4728, y = 20.3333;
  return `M${P([3.6667 + 0.45 * vong, 14.3333])}Q3.7 16 3.7 17.7C3.7 19.1 ${P([6.3333 - h / c, y - (s * h) / c])} 6.3 20.3C${P([11, y + vong * 1.3333])} ${P([15.6667, y + vong * 1.3333 + cuoi * 0.5])} ${P([20.3333, y + cuoi])}`;
};
const xa = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Mốc viết lệch so với lúc nghỉ (dai: nghỉ là 0). ca: như KENH; nuoc: khay võng; khay: kênh dời cả khay. */
export const caNhay = (dur, { ca: M, nuoc, khay: KH }, sai = 0.35, yen = 0.1) => {
  for (const k in M) if (!KENH.includes(k)) throw Error(`không có mốc "${k}"`);
  const f = KENH.map((k, i) => { const g = M[k] ? doc("tx", M[k], dur) : () => 0; return (t) => NGHI[i] + g(t); }), at = (t) => f.map((g) => g(t));
  // Dời và nghiêng cả con cá nằm ở bộ phận "ca", nấc chỉ tả phần uốn nên ít nấc.
  const uon = (t) => at(t).map((v, i) => (i < 3 ? 0 : v)), Z = gomNac(dur, uon, NGHI, (p, q) => { const a = [...ca(p).D.map(veDay(p)), ...baNganh(p)], b = [...ca(q).D.map(veDay(q)), ...baNganh(q)]; return Math.max(...a.map((v, i) => xa(v, b[i]))); }, "n", sai, yen);
  const V = doc("tx", nuoc, dur), Y = gomNac(dur, (t) => [V(t)], [0], (p, q) => Math.abs(p[0] - q[0]), "k", sai - 0.05, yen);
  const nho = new Map(), Dy = (t) => { if (!nho.has(t)) nho.set(t, day(at(t))); return nho.get(t); }, nut = nutCua(...Object.values(M)), up = KH ? { up: "khay" } : {};
  return { nac: [Z.nac, Y.nac], spec: spec(dur, {
    yen: yenNghi(dur), ca: gon({ o: GIUA.map(so).join(" "), tx: gonMoc((t) => Dy(t)[0][0] - GIUA[0], dur, 0.04, nut, 0, 2), ty: gonMoc((t) => Dy(t)[0][1] - GIUA[1], dur, 0.04, nut, 0, 2), r: gonMoc((t) => (Dy(t)[1] - GOC) / RAD, dur, 0.4, nut, 0, 1) }), ...Object.fromEntries(Object.entries(Z.parts).map(([k, v]) => [k, { ...v, up: "ca" }])), ...(KH ? { khay: gon({ o: "12 20.3333", ...KH }) } : {}), ...Object.fromEntries(Object.entries(Y.parts).map(([k, v]) => [k, gon({ ...v, ...up })])),
  }, { tron: true }) };
};
/** Cuộn (âm) và duỗi (dương) thân bằng một dãy mốc chung cho ba đốt, V là độ duỗi từng đốt: lúc nào cũng đi trên cùng một dãy dáng nên ít nấc. */
export const duoiThan = (m, V) => Object.fromEntries(V.map((k, i) => ["c" + (i + 1), nhan(m, k)]));
const KHAY = "M3.6667 14.3333v3.3333c0 1.4733 1.1933 2.6667 2.6667 2.6667H20.3333", THAN = "M20 8h-5.3333c-3.1293 0-5.6667 2.5373-5.6667 5.6667", MUI = "M16 3.6667 20.3333 8 16 12.3333";
export const veCa = ([nac, nacK]) => {
  const ten = (c) => net("ny", THAN + MUI, c) + netNac(nac, "n", than, c), nuoc = (c) => net("ky", KHAY, c) + netNac(nacK, "k", khay, c);
  return { outline: nuoc(1) + ten(2), "outline-duo": nuoc(1) + ten(1), fill: nuoc(1) + ten(2), "fill-duo": mo(0.4, nuoc(2)) + ten(1) };
};
/** Tên bộ phận để đo khe. */
export const BP = { than: ["ny", ...Array.from({ length: 40 }, (_, i) => "n" + i)].join(","), khay: ["ky", ...Array.from({ length: 40 }, (_, i) => "k" + i)].join(",") };
// ===== share-right-4 =====
const DUR = 1000, B = caNhay(DUR, {
  ca: {
    x: "183.333S -1.2, 216.667L -1.2, 366.667O -1.5, 433.333L -1.5, 583.333S 0, 750S -.2, 883.333S 0", y: "183.333S 3, 216.667L 3, 366.667O -1.7, 433.333L -1.7, 583.333S -1, 733.333S .4, 883.333S 0",
    nga: "183.333S -16, 216.667L -16, 350S 42, 433.333L 42, 600S 42, 766.667S -5, 900S 0", ...duoiThan("183.333S -.4, 216.667L -.4, 350S 1, 433.333L 1, 600S .35, 766.667S -.1, 900S 0", [-36, -34, 7]),
  },
  nuoc: "183.333S 1.7, 216.667L 1.7, 316.667O -1.3, 433.333S .6, 550S 0, 666.667O 1.3, 783.333S -.5, 900S 0",
});
export default {
  y: "Cá nhảy khỏi mặt nước: mũi tên cuộn mình ghì đuôi xuống làm khay võng, quẫy một cái vọt chếch lên cao thân duỗi thẳng, mặt khay gợn hai đầu, rồi ngả ngang đầu sang phải uốn cong đáp về chỗ",
  spec: B.spec, ve: veCa(B.nac),
};
