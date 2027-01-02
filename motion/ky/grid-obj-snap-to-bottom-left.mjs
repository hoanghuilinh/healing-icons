import { spec, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { luoiO, khungDut, nhan } from "./grid-empty-obj-bottom-left.mjs";
// ===== Dùng chung cho grid-obj-snap-*: một ô đặc "v" ở một góc và ba khung nét đứt ở ba góc kia. =====
//   khungO(dur, "abc", moc): nhiều khung nét đứt cùng lúc. Tên khung là chỗ của nó: a trên trái, b trên phải, c dưới phải, d dưới trái.
//     moc[tên]: { tx, ty, r, o } cả khung dời, nghiêng (chạy liên tục); goc: { a: {tx, ty, r}, b, c, d } bốn góc của khung ấy dời riêng (mở cửa, khép).
//     Bộ phận: "a" là cả khung trên trái, "ac" là góc dưới phải của nó. Trả { bp, net(màu) }.
//   oHut(dur, cho, v, khung): trọn một icon; cho: chỗ của ô ("d" là dưới trái), v: mốc của ô như luoiO, khung: moc của khungO. Mốc đếm bằng khung 60 Hz.
export const CHO = { a: [3, 3, 9.6667, 9.6667], b: [14.3333, 3, 21, 9.6667], c: [14.3333, 14.3333, 21, 21], d: [3, 14.3333, 9.6667, 21] };
export const khungO = (dur, ten, moc) => {
  const bp = {}, ve = [];
  for (const n of ten) {
    const { goc = {}, o, ...m } = moc[n] ?? {}, K = khungDut(dur, CHO[n], goc), [x0, y0, x1, y1] = CHO[n];
    bp[n] = { o: o ?? `${+((x0 + x1) / 2).toFixed(4)} ${+((y0 + y1) / 2).toFixed(4)}`, ...Object.fromEntries(Object.entries(m).map(([k, s]) => [k, k60(s)])) };
    for (const [k, p] of Object.entries(K.bp)) bp[n + k[1]] = { ...p, up: n };
    ve.push((c) => K.net(c).replace(/data-part="k/g, `data-part="${n}`));
  }
  return { bp, net: (c = 1) => ve.map((f) => f(c)).join("") };
};
export const oHut = (dur, cho, v, khung) => {
  const L = luoiO(dur, { v: CHO[cho] }, { v }, { sai: 0.25, yen: 0.1 }), K = khungO(dur, "abcd".replace(cho, ""), khung), bp = { ...L.bp, v: { ...L.bp.v, deu: 90 } };
  return { spec: spec(dur, { ...bp, ...K.bp }, { tron: true }), ve: { outline: K.net() + L.net("v", 2), "outline-duo": mo(0.3, L.nen("v", 2)) + K.net() + L.net("v"), fill: K.net() + L.dac("v", 2), "fill-duo": mo(0.4, L.dac("v", 2)) + K.net() } };
};
const DI = "4S -.3, 6L -.3, 16S 3.2, 24L 3.2, 30F -.3, 34O 0", BEP = "29L 0, 32O 1.8, 38S -.5, 45S 0";
const ne = (x, y, tr) => { const f = (v) => `3L 0, 11S ${v}, 27L ${v}, ${32 + tr}S 0, ${35 + tr}O ${(v * 0.85).toFixed(3)}, ${42 + tr}S ${(-v * 0.2).toFixed(3)}, ${49 + tr}S 0`; return { tx: f(x), ty: f(y) }; };
export default {
  y: "Thả rơi: ô bị nhấc bổng chéo lên giữa lưới, ba khung lách ra nhường, ô treo lắc lư một nhịp, rồi tuột tay rơi hút phập vào góc dưới trái bẹp dí, hai khung kề rung mạnh, khung chéo rung nhẹ trễ hơn",
  ...oHut(950, "d", { o: "6.3333 14.3333", tx: DI, ty: nhan(-1, DI), r: "6L 0, 12S -9, 17S 8, 22S -4, 26S 0", y0: BEP, x1: nhan(.35, BEP), x0: nhan(-.1, BEP) }, {
    a: { ...ne(-0.8, -1.9, 0), r: "32L 0, 35O 7, 42S -3, 49S 0" }, c: { ...ne(1.9, 0.8, 0), r: "32L 0, 35O -7, 42S 3, 49S 0" }, b: { ...ne(0.5, -0.5, 3) },
  }),
};
