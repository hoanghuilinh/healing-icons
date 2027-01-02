import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung cho họ grid*: ô bo góc đổi cỡ và khung nét đứt. Mọi mốc viết bằng SỐ KHUNG 60 Hz ("7S -2" là tới -2 ở khung thứ 7). =====
// 1. Ô bo góc (nhập từ file này):
//      const L = luoiO(DUR, { a: [3, 3, 9.6667, 9.6667], ... }, { a: { x1: "7S 2, 20S 0", ty: "..." }, ... }, { rieng, sai, yen, bo });
//      spec(DUR, { ...L.bp, <bộ phận khác> }, { tron: true })
//    Tham số 2: [trái, trên, phải, dưới] theo ĐƯỜNG GIỮA NÉT của từng ô (mảng Fill cũng ghi vậy: mép mảng lùi vào 1).
//    Tham số 3, mốc từng ô: x0, y0, x1, y1 là bốn cạnh dời bao nhiêu (vẽ sẵn theo nấc, nét luôn dày 2, góc luôn tròn đều, hẹp thì thành viên thuốc);
//      tx, ty, r, s là cả ô dời, nghiêng (chạy liên tục, không thêm nấc), o là gốc xoay (mặc định tâm ô). Cái gì cả ô cùng làm thì để ở tx, ty, r cho nhẹ.
//    rieng: { "outline-duo": { a: [...] } } khi hình nghỉ của style khác bản Outline. sai, yen: độ lệch cho phép của nấc lúc chạy, lúc gần đứng yên.
//    Vẽ: L.net("ab", màu, kiểu) viền; L.nen("ab", màu, kiểu) chỉ ruột (nền Outline Duo); L.dac("ab", màu, kiểu) mảng đặc (Fill, Fill Duo). Bọc mo(0.3 | 0.4, ...) như thường.
//    Hai ô chung một vách (ô này nở, ô kia co) thì cho cùng một dãy mốc: nấc trùng nhau, khe không đổi ở mọi tần số màn hình.
// 2. Khung nét đứt bốn góc: khungDut(DUR, [trái, trên, phải, dưới], { a: {tx, ty, r}, b, c, d }) với a trên trái, b trên phải, c dưới phải, d dưới trái; góc xoay đặt ở chính góc.
//    Trả { bp, net(màu) }; bộ phận tên ka, kb, kc, kd. Khép mỗi góc vào 1,35 (cả hai chiều) là đầu nét gối nhau thành ô liền cạnh 3,97 (ngậm miệng); 0,6667 mới chạm điểm, còn khía.
// 2b. Ô chỉ có một, hai cạnh chạy mà không nghiêng riêng phần: dùng ô xén bằng mặt nạ (vanh, tam, nen ở grid-layout-2.mjs) nhẹ hơn luoiO nhiều, không có nấc.
// 3. Vách ngăn dời chỗ (khe trắng ở Fill, nét ở Outline): vachKhoet ở grid-layout-3.mjs.
const s2 = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1."), noi = (...V) => V.map(s2).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
/** Ô bo góc, đường giữa nét. */
export const oBo = ([x0, y0, x1, y1], bo = 1.3333) => {
  const r = Math.max(0.01, Math.min(bo, (x1 - x0) / 2, (y1 - y0) / 2)), w = x1 - x0 - 2 * r, h = y1 - y0 - 2 * r, a = (x, y) => `a${noi(r, r, 0, 0, 1, x, y)}`;
  return `M${noi(x0 + r, y0)}h${s2(w)}${a(r, r)}v${s2(h)}${a(-r, r)}h${s2(-w)}${a(-r, -r)}v${s2(-h)}${a(r, -r)}Z`;
};
const CANH = ["x0", "y0", "x1", "y1"], KENH = ["tx", "ty", "r", "s", "sx", "sy"];
const kenh = (m) => gon(Object.fromEntries(KENH.map((k) => [k, m[k] && k60(m[k])])));
export const luoiO = (dur, O, moc, { rieng = {}, sai = 0.3, yen = 0.1, bo } = {}) => {
  const bp = {}, NAC = {};
  for (const [n, e] of Object.entries(O)) {
    const m = moc[n] ?? {}; for (const k in m) if (k !== "o" && !CANH.includes(k) && !KENH.includes(k)) throw Error(`ô ${n}: không có mốc "${k}"`);
    const mang = KENH.some((k) => m[k]), goc = { o: m.o ?? `${s2((e[0] + e[2]) / 2)} ${s2((e[1] + e[3]) / 2)}`, ...kenh(m) };
    if (!CANH.some((k) => m[k])) { bp[n] = goc; continue; }
    const F = CANH.map((k) => (m[k] ? doc("tx", k60(m[k]), dur) : () => 0)), Z = gomNac(dur, (t) => F.map((f) => f(t)), [0, 0, 0, 0], (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), n, sai, yen);
    NAC[n] = Z.nac; if (mang) bp[n] = goc;
    for (const [k, p] of Object.entries(Z.parts)) bp[k] = gon({ ...p, up: mang ? n : undefined });
  }
  const lop = (mau) => (ten, c = 1, kieu = "outline") => mau(c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + [...ten].map((n) => {
    const e = (rieng[kieu] ?? {})[n] ?? O[n], N = NAC[n];
    return `<path data-part="${n}${N ? "y" : ""}" d="${oBo(e, bo)}"/>` + (N ?? []).map((v, i) => `<path data-part="${n}${i}" d="${oBo(e.map((x, j) => x + v[j]), bo)}" ${AN}/>`).join("");
  }).join("") + "</g>";
  const C2 = "var(--hi-c2,currentColor)";
  return { bp, nac: NAC, net: lop((c) => net("x", "", c)), nen: lop((c) => mang("x", "", c)), dac: lop((c) => (c === 2 ? net("x", "", 2).replace('fill="none"', "").replace('style="stroke:', `style="fill:${C2};stroke:`) : net("x", "", 1).replace('fill="none"', 'fill="currentColor"'))) };
};
export const khungDut = (dur, [x0, y0, x1, y1], moc) => {
  const G = { a: [x0, y0, `M${noi(x0, y0 + 1.6667)}v-.3333a1.3333 1.3333 0 0 1 1.3333-1.3333h.3333`], b: [x1, y0, `M${noi(x1 - 1.6667, y0)}h.3333a1.3333 1.3333 0 0 1 1.3333 1.3333v.3333`], c: [x1, y1, `M${noi(x1, y1 - 1.6667)}v.3333a1.3333 1.3333 0 0 1-1.3333 1.3333h-.3333`], d: [x0, y1, `M${noi(x0 + 1.6667, y1)}h-.3333a1.3333 1.3333 0 0 1-1.3333-1.3333v-.3333`] };
  return { bp: Object.fromEntries(Object.entries(G).map(([k, [x, y]]) => ["k" + k, { o: `${s2(x)} ${s2(y)}`, ...kenh(moc[k] ?? {}) }])), net: (c = 1) => Object.entries(G).map(([k, g]) => net("k" + k, g[2], c)).join("") };
};
// ===== grid-empty-*: ba ô đặc a (trên trái), b, c và một khung trống =====
export const veTrong = (L, K) => ({
  outline: L.net("abc") + K.net(2), "outline-duo": mo(0.3, L.nen("abc", 2)) + L.net("abc") + K.net(),
  fill: L.dac("abc") + K.net(2), "fill-duo": mo(0.4, L.dac("abc", 2)) + K.net(),
});
export const O = { a: [3, 3, 9.6667, 9.6667], b: [14.3333, 3, 21, 9.6667], c: [14.3333, 14.3333, 21, 21] }, CHO = [3, 14.3333, 9.6667, 21];
/** Nhân cả dãy mốc với k. */
export const nhan = (k, s) => s.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(v * k).toFixed(4)}`);
/** Ô đứng trên đáy bị bẹp m đơn vị (âm là vươn cao), bề ngang phình thót theo đúng tỉ lệ: một số duy nhất nên ít nấc. */
export const bep = (m) => ({ y0: m, x0: nhan(-0.6667, m), x1: nhan(0.6667, m) });
const DUR = 950;
// Lúc ô ngồi trong khung (khung hình 21 đến 29) bốn góc nét đứt bám đúng bốn góc ô nên thành một ô liền: góc trên đi theo đáy cộng độ bẹp.
const L = luoiO(DUR, O, {
  a: { ty: "6S -.6, 9S -.5, 18F 11.3333, 21O 11.9333, 29L 11.9333, 31F 11, 40O -.15, 49S .15, 55S 0", ...bep("6S 1.2, 9S .2, 14F -2, 16L -2, 18S 0, 21O 1.4, 25S -.8, 29S 1.4, 31S 0, 33S -1.8, 34L -1.8, 37S -.2, 44S .8, 52S 0") },
  b: { o: "17.6667 9.6667", r: "8L 0, 15O -12, 19L -12, 24O 6, 33S 0, 40S -5, 52S 0", tx: "8L 0, 15O -.7, 19L -.7, 24O .6, 33S 0, 40S -.4, 52S 0", ty: "8L 0, 15O .5, 19L .5, 24O -1, 33S 0" },
  c: { o: "21 21", ty: "19L 0, 23O -1.1, 28F 0, 44L 0", tx: "19L 0, 23O .35, 32S .2, 42S 0", r: "19L 0, 23O 9, 30S 0, 44L 0" },
}, { sai: 0.2, yen: 0.08 });
/** Khung đón: ngang là nửa trái (nửa phải soi lại), noc và day là độ cao góc trên, góc dưới, xoe là góc toè của hai góc trên. */
export const khungDon = (dur, tren, duoi, noc, day, xoe) => khungDut(dur, CHO, { a: { tx: tren, ty: noc, r: nhan(-1, xoe) }, b: { tx: nhan(-1, tren), ty: noc, r: xoe }, c: { tx: nhan(-1, duoi), ty: day }, d: { tx: duoi, ty: day } });
// Hai góc trên toè ra mời, ô nở về bề ngang thật trước khi tới đáy và bốn góc ôm đúng bề ngang ấy (tren = -0,6667 x độ bẹp) nên ở bản tô không lòi ra hai bên.
const K = khungDon(DUR, "3L 0, 9S -1.9, 14L -1.9, 18S 0, 21O -.9333, 25S .5333, 29S -.9333, 31S 0, 33S 1.2, 34L 1.2, 38O -1, 47S 0", "18L 0, 21O -.9333, 25S .5333, 29S -.9333, 31S -.3, 37S 0",
  "18L 0, 21O 2, 25S -.2, 29S 2, 31F -.1, 34O -.6, 46S 0", "18L 0, 21O .6, 29L .6, 31F -.3333, 33O -.8, 42S .2, 50S 0", "3L 0, 9S 20, 14L 20, 18S 0, 34L 0, 38O 14, 47S 0");
export default {
  y: "Tụt chân: ô trên trái hụt một cái rơi thõng xuống, khung nét đứt há miệng đón rồi siết ôm lấy, ô bên cạnh ngả đầu nhìn, ô dưới giật nẩy, rồi khung nhún hất kẻ lọt hố bay về chỗ cũ",
  spec: spec(DUR, { ...L.bp, ...K.bp }, { tron: true }), ve: veTrong(L, K),
};
