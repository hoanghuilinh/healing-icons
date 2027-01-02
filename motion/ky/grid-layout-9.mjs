import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { gomNac } from "./reuse.mjs";
import { vachKhoet } from "./grid-layout-3.mjs";
import { doi } from "./grid-layout-4.mjs";
import { vanh, tam } from "./grid-layout-2.mjs";
// Cây đàn: vách dọc v là ngón tay, mép trái L là thân đàn, hai vạch ngang a (trên), b (dưới) là dây căng từ vách tới mép phải.
// Dây võng vẽ sẵn theo nấc, bề dài co giãn liên tục bằng sx quanh mép phải nên luôn dính vách.
const s = (n) => +n.toFixed(2), BO = 2.3333, K = 0.4477;
/** Đường bậc ba qua hai nút đã biết độ cao và độ dốc. */
const doan = ([x1, y1, d1], [x2, y2, d2]) => { const h = (x2 - x1) / 3; return `C${s(x1 + h)} ${s(y1 + d1 * h)} ${s(x2 - h)} ${s(y2 - d2 * h)} ${s(x2)} ${s(y2)}`; };
/** Đường tuyệt đối (M L H V C A Z) viết lại thành tương đối, hai số lẻ: nhẹ còn khoảng một nửa. */
export const nenDuong = (d) => {
  let x = 0, y = 0, X = 0, Y = 0, ra = "", cu = "";
  const n2 = (v) => `${+v.toFixed(2)}`.replace(/^(-?)0\./, "$1."), viet = (c, v) => { const q = v.map(n2).reduce((p, k) => p + (p && k[0] !== "-" ? " " : "") + k, ""); ra += c !== cu ? c + q : (q[0] === "-" ? "" : " ") + q; cu = c; };
  for (const [, c, r] of d.matchAll(/([MLHVCAZ])([^MLHVCAZ]*)/g)) {
    const v = (r.match(/-?\d*\.?\d+/g) ?? []).map(Number), toi = (a, b) => { x = +(x + +(a - x).toFixed(2)).toFixed(2); y = +(y + +(b - y).toFixed(2)).toFixed(2); };
    if (c === "Z") { ra += "Z"; cu = ""; [x, y] = [X, Y]; } else if (c === "M") { [x, y] = [X, Y] = v.map((k) => +k.toFixed(2)); ra += `M${n2(x)} ${n2(y)}`; cu = ""; }
    else if (c === "H") { viet("h", [v[0] - x]); toi(v[0], y); } else if (c === "V") { viet("v", [v[0] - y]); toi(x, v[0]); } else if (c === "L") { viet("l", [v[0] - x, v[1] - y]); toi(...v); }
    else if (c === "A") { viet("a", [...v.slice(0, 5), v[5] - x, v[6] - y]); toi(v[5], v[6]); } else for (let i = 0; i < v.length; i += 6) { viet("c", v.slice(i, i + 6).map((k, j) => k - (j % 2 ? y : x))); toi(v[i + 4], v[i + 5]); }
  }
  return ra;
};
/** Ít dáng hơn: gom mọi dáng suốt lượt thành vài dáng đại diện (sai: lệch cho phép lúc chạy, yen: lúc gần đứng yên), trả hàm f(t) đưa cho dangNe. */
export const itDang = (dur, f, sai = 0.35, yen = 0.12) => {
  const lech = (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), O = f(0).map(() => 0), N = [O, ...gomNac(dur, f, O, lech, "x", sai, yen).nac];
  return (t) => { const v = f(t); return N.reduce((p, q) => (lech(q, v) < lech(p, v) ? q : p)); };
};
const DAY = { a: 9, b: 15 }, KHE = { a: 8.3333, b: 15.6667 };
// Đầu trái lùi vào 10,6 (vẫn nằm trong vách) để lúc dây giãn dài đầu tròn không thò qua bên kia vách.
const day = (y) => ([v]) => nenDuong(v ? `M10.6 ${y}${doan([10.6, y, v * 0.3], [15.3, y + v, 0])}${doan([15.3, y + v, 0], [20, y, -v * 0.3])}` : `M10.6 ${y}H20`);
/** Khe trắng giữa hai tấm ở bản tô: cong theo dây, bốn góc tấm vẫn bo tròn. */
const ranh = (yc) => ([v]) => {
  const N = 5.6667, x0 = 10, x1 = 21.3333, xm = 15.6667, g = (x) => { const u = Math.min(x - x0, x1 - x) / N; return v * u * u * (3 - 2 * u); }, dg = (x) => { const u = Math.min(x - x0, x1 - x) / N; return ((x < xm ? 1 : -1) * v * 6 * u * (1 - u)) / N; };
  const a = x0 + BO, b = x1 - BO, q = BO * (1 - K);
  const mep = (y, h, p, r, d) => { const e = p === a ? x0 : x1; return d ? `L${s(e)} ${s(y + h * BO)}C${s(e)} ${s(y + h * BO * K)} ${s(p - r * q)} ${s(y + g(p) - r * q * dg(p))} ${s(p)} ${s(y + g(p))}` : `C${s(p + r * q)} ${s(y + g(p) + r * q * dg(p))} ${s(e)} ${s(y + h * BO * K)} ${s(e)} ${s(y + h * BO)}`; };
  const M = (x, y) => [x, y + g(x), dg(x)], t = yc - 1, d = yc + 1;
  return nenDuong(`M7 ${s(t - BO)}${mep(t, -1, a, 1, 1)}${doan(M(a, t), M(xm, t))}${doan(M(xm, t), M(b, t))}${mep(t, -1, b, 1, 0)}H24V${s(d + BO)}${mep(d, 1, b, -1, 1)}${doan(M(b, d), M(xm, d))}${doan(M(xm, d), M(a, d))}${mep(d, 1, a, -1, 0)}H7Z`);
};
/** v: vách chạy, L: mép trái cả khung chạy (bỏ thì đứng yên), a, b: độ võng dây trên, dây dưới (dương là xuống); root: cả đàn. Mốc đếm bằng khung 60 Hz. */
export const dan = (dur, { v, L, a, b, root = {} }) => {
  const P = Object.fromEntries(Object.entries({ a, b }).map(([n, m]) => { const f = doc("tx", k60(m), dur); return [n, dangNe(dur, n, itDang(dur, (t) => [f(t)]), [0.01], { up: "k", tranh: [k60(v)] })]; }));
  const o = "12 12";
  const VL = { n: "khung", khoi: [-9, 2, 21.3333, 22], xen: [["L", 2.6667, -1]] };
  const nenTrai = mang("n", "M9.6667 3H5C4.2641 3 3.6667 3.5975 3.6667 4.3333V19.6667C3.6667 20.4025 4.2641 21 5 21H9.6667Z", 2);
  const vien = L ? vanh(VL) : net("khung", "M5 21 19 21C19.7364 21 20.3333 20.4031 20.3333 19.6667L20.3333 4.3333C20.3333 3.5969 19.7364 3 19 3L5 3C4.2636 3 3.6667 3.5969 3.6667 4.3333L3.6667 19.6667C3.6667 20.4031 4.2636 21 5 21Z");
  const trong = (c) => lopDang(P.a, day(DAY.a), "net", c) + lopDang(P.b, day(DAY.b), "net", c) + net("v", "M9.6667 21V3", c);
  const PHAI = khoet(vachKhoet("v", [-2, 2, 21.3333, 22], 9, { doc: true })[1] + lopDang(P.a, ranh(KHE.a), "mang", "#000") + lopDang(P.b, ranh(KHE.b), "mang", "#000"), mang("khung", "M5 2H19A2.3333 2.3333 0 0 1 21.3333 4.3333V19.6667A2.3333 2.3333 0 0 1 19 22H-8V2Z"), "p");
  const trai = (c) => tam({ n: "t", khoi: [-9, 2, 17, 22], xen: [["L", 2.6667, -1], ["v", 8, 1]] }, c);
  const nen = L ? { tx: k60(L) } : { sx: k60(doi(v, 1 / 6, 1)) };
  return {
    spec: spec(dur, {
      root: Object.fromEntries(Object.entries({ o, ...root }).map(([k, m]) => [k, k === "o" ? m : k60(m)])), khung: { o }, t: { o }, L: { o, ...(L ? { tx: k60(L) } : {}) }, v: { o, tx: k60(v) },
      k: { o: "21.3333 12", sx: k60(doi(v, -1 / 11.3333, 1)) }, n: { o: "3.6667 12", ...nen }, ...P.a.bp, ...P.b.bp,
    }, { tron: true }),
    ve: { outline: trong(2) + vien, "outline-duo": mo(0.3, nenTrai) + vien + trong(1), fill: trai(2) + PHAI, "fill-duo": mo(0.4, trai(2)) + PHAI },
  };
};
export default {
  y: "Gảy đàn: vách dọc ấn sang phải làm hai dây chùng võng xuống, rồi búng phắt về trái, dây trên quật lên rồi rung, dây dưới quật theo rung trễ hơn một nhịp, nhỏ dần rồi lặng",
  ...dan(950, {
    v: "9S 2.9, 12L 2.9, 17F -.9, 22S .4, 28S 0", a: "3L 0, 10S 1.3, 13L 1.3, 18O -1.9, 20L -1.9, 26S 1.5, 32S -1.1, 38S .7, 44S -.35, 50S 0",
    b: "4L 0, 11S 1.5, 15L 1.5, 21O -1.9, 23L -1.9, 29S 1.5, 35S -1.1, 41S .6, 47S -.3, 53S 0", root: { tx: "9S .6, 12L .6, 18F -1.2, 20L -1.2, 29S .3, 38S 0" },
  }),
};
