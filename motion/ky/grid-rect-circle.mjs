import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung: hình đất nặn, vuông bo góc thành tròn và ngược lại, nét luôn dày 2. Mốc đếm bằng khung 60 Hz. =====
//   const D = datNan(dur, { a: [trái, trên, phải, dưới, bo], ... }, { a: { x0, y0, x1, y1, bo, tx, ty, r, o } }, sai, yen);
//   bốn cạnh và bo là độ dời so với lúc nghỉ (vẽ sẵn theo nấc); bo quá nửa cạnh thì thành hình tròn hay bầu dục. tx, ty, r chạy liên tục.
//   Trả { bp, net(tên, màu), nen(tên, màu), dac(tên, màu) }.
const s2 = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1."), noi = (...V) => V.map(s2).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
export const hinhMem = ([x0, y0, x1, y1, bo]) => {
  const p = Math.min(bo, (x1 - x0) / 2), q = Math.min(bo, (y1 - y0) / 2), w = x1 - x0 - 2 * p, h = y1 - y0 - 2 * q, a = (x, y) => `a${noi(p, q, 0, 0, 1, x, y)}`;
  return `M${noi(x0 + p, y0)}${w > 0.01 ? `h${s2(w)}` : ""}${a(p, q)}${h > 0.01 ? `v${s2(h)}` : ""}${a(-p, q)}${w > 0.01 ? `h${s2(-w)}` : ""}${a(-p, -q)}${h > 0.01 ? `v${s2(-h)}` : ""}${a(p, -q)}Z`;
};
const CANH = ["x0", "y0", "x1", "y1", "bo"], C2 = "var(--hi-c2,currentColor)";
export const datNan = (dur, O, moc, sai = 0.28, yen = 0.1) => {
  const bp = {}, NAC = {};
  for (const [n, e] of Object.entries(O)) {
    const m = moc[n] ?? {}, goc = { o: m.o ?? `${s2((e[0] + e[2]) / 2)} ${s2((e[1] + e[3]) / 2)}`, ...gon(Object.fromEntries(["tx", "ty", "r"].map((k) => [k, m[k] && k60(m[k])]))) };
    bp[n] = goc;
    if (!CANH.some((k) => m[k])) continue;
    const F = CANH.map((k) => (m[k] ? doc("tx", k60(m[k]), dur) : () => 0)), Z = gomNac(dur, (t) => F.map((f) => f(t)), [0, 0, 0, 0, 0], (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]) * (i === 4 ? 0.6 : 1))), n, sai, yen);
    NAC[n] = Z.nac; for (const [k, p] of Object.entries(Z.parts)) bp[k] = gon({ ...p, up: n });
  }
  const lop = (mau) => (ten, c = 1) => mau(c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + [...ten].map((n) => `<path data-part="${n}${NAC[n] ? "y" : ""}" d="${hinhMem(O[n])}"/>` + (NAC[n] ?? []).map((v, i) => `<path data-part="${n}${i}" d="${hinhMem(O[n].map((x, j) => x + v[j]))}" ${AN}/>`).join("")).join("") + "</g>";
  return { bp, net: lop((c) => net("x", "", c)), nen: lop((c) => mang("x", "", c)), dac: lop((c) => (c === 2 ? net("x", "", 2).replace('fill="none"', "").replace('style="stroke:', `style="fill:${C2};stroke:`) : net("x", "", 1).replace('fill="none"', 'fill="currentColor"'))) };
};
// a (trên trái), c (dưới phải) là vuông; b (trên phải), d (dưới trái) là tròn.
export const O = { a: [3.6667, 3.6667, 9.6667, 9.6667, 1.3333], b: [14, 3.3333, 20.6667, 10, 3.3333], c: [14.3333, 14.3333, 20.3333, 20.3333, 1.3333], d: [3.3333, 14, 10, 20.6667, 3.3333] };
/** Cộng nhiều dãy mốc (đếm bằng khung) thành một dãy ghi từng khung: cong(số khung, [hệ số, dãy], ...). Chỉ dùng cho cạnh và bo, vì các mốc ấy chỉ để chọn nấc, không ghi vào dữ liệu. */
export const cong = (N, ...K) => { const F = K.filter(([k]) => k).map(([k, s]) => [k, doc("tx", s, N)]); return Array.from({ length: N + 1 }, (_, i) => `${i}L ${+F.reduce((t, [k, f]) => t + k * f(i), 0).toFixed(3)}`).join(", "); };
/** Hình gốc (0) đổi sang hình kia (1) theo dãy m; ep: [[dãy, x0, y0, x1, y1], ...] các cú bẹp cộng thêm vào từng cạnh. */
export const nan = (N, vuong, m, ep = []) => { const k = vuong ? -1 / 3 : 1 / 3, g = (i, dau) => cong(N, [dau * k, m], ...ep.map((e) => [e[i + 1], e[0]])); return { x0: g(0, 1), y0: g(1, 1), x1: g(2, -1), y1: g(3, -1), bo: cong(N, [vuong ? 2.05 : -2, m]) }; };
export const veNan = (D) => ({ outline: D.net("ac") + D.net("bd", 2), "outline-duo": mo(0.3, D.nen("bd", 2)) + D.net("abcd"), fill: D.dac("ac") + D.dac("bd", 2), "fill-duo": mo(0.4, D.dac("bd", 2)) + D.dac("ac") });
const N = 57, E = [-1, 0.9, 1, -0.9];
const V = nan(N, true, "5S 0, 9S .25, 13S 1, 29L 1, 33S .3, 37S -.12, 44S 0", [["5S .45, 9S -.5, 13S 0, 29L 0, 33S -.45, 37S .4, 44S 0", ...E]]), T = nan(N, false, "5S 0, 11S .3, 15S 1, 31L 1, 35S .3, 39S 0", [["5S -.45, 11S .6, 15S -.3, 20S 0, 31L 0, 35S .55, 39S -.4, 46S 0", ...E]]);
const lan = (x, y) => ({ tx: `9L 0, 20S ${x}, 27S ${x * 0.8}, 36S 0`, ty: `9L 0, 20S ${y}, 27S ${y * 0.8}, 36S 0` });
const D = datNan(950, O, {
  a: { ...V, ...lan(-0.9, -0.9), r: "5S -12, 13S 30, 27S 0, 31L 0, 37S 9, 45S 0" }, c: { ...V, ...lan(0.9, 0.9), r: "5S -12, 13S 30, 27S 0, 31L 0, 37S 9, 45S 0" },
  b: { ...T, r: "11L 0, 17S 14, 23S -9, 29S 0" }, d: { ...T, r: "11L 0, 17S -14, 23S 9, 29S 0" },
}, 0.4, 0.16);
export default {
  y: "Đất nặn: hai ô vuông bị bàn tay vê cho lăn tròn, cùng lúc hai cục tròn bị nắn ra góc thành vuông ngồi phịch xuống chao nghiêng, giữ một nhịp, rồi cả bốn bật trả lại hình của mình",
  spec: spec(950, D.bp, { tron: true }), ve: veNan(D),
};
