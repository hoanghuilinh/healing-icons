import { spec, net, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { luoiO, nhan } from "./grid-empty-obj-bottom-left.mjs";
// Hai ô a (trên), b (dưới) là búa chữ, bốn dòng l1 đến l4 là chữ gõ ra: nét thẳng liền, dài ngắn bằng kênh d.
const Y = [5, 9, 15, 19], dong = (c) => Y.map((y, i) => net(`l${i + 1}`, `M13.6667 ${y}H20.3333`, c)).join("");
/** a, b: kênh hai ô (như luoiO); l: kênh của bốn dòng (d: phần bị rút, 0 là đủ dài). Mốc đếm bằng khung 60 Hz. */
export const danhChu = (dur, { a, b, l }) => {
  const L = luoiO(dur, { a: [3.6667, 3.6667, 9.6667, 9.6667], b: [3.6667, 14.3333, 9.6667, 20.3333] }, { a, b }, { sai: 0.25, yen: 0.1 });
  const dg = Object.fromEntries(l.map((m, i) => [`l${i + 1}`, { o: `13.6667 ${Y[i]}`, ...Object.fromEntries(Object.entries(m).map(([k, v]) => [k, k === "up" ? v : k60(v)])) }]));
  return { spec: spec(dur, { ...L.bp, ...dg }, { tron: true }), ve: { outline: dong(2) + L.net("ab"), "outline-duo": mo(0.3, L.nen("ab", 2)) + dong(1) + L.net("ab"), fill: dong(2) + L.dac("ab"), "fill-duo": mo(0.4, dong(2)) + L.dac("ab") } };
};
/** Cả dãy mốc muộn hơn k khung hình. */
export const tre = (k, m) => m.replace(/([\d.]+)(?=[OGFPSL] )/g, (n) => +n + k);
// Một số m cho cả ô: dương là bị gõ bẹp ngang từ bên trái, âm là phồng ra lúc nuốt dòng.
const go = (m) => ({ x0: nhan(1, m), x1: nhan(0.4, m), y0: nhan(-0.3, m), y1: nhan(0.3, m) });
const BUA = "3L 0, 8S -.8, 11L -.8, 13O 1.8, 16S 0, 18O 1.8, 21S 0, 23O 2.1, 29S -.3, 35S 0";
const D1 = "1L 0, 9F .86, 12L .86, 14O .6, 17L .6, 19O .25, 22L .25, 24O 0", D2 = "2L 0, 10F .86, 12L .86, 14O .42, 17L .42, 19O .16, 22L .16, 24O 0", DAY = "22L 0, 24O .5, 31S 0";
export default {
  y: "Máy đánh chữ: bốn dòng rút tuột vào hai ô, ô trên giật bẹp từng cú, mỗi cú nhả hai dòng dài thêm một khúc, gõ ba cú thì đầy, xuống hàng ô dưới gõ tiếp ba cú",
  ...danhChu(1050, {
    a: go(BUA), b: go("15L 0, 20S -.8, 26L -.8" + tre(15, BUA).replace(/^.*?26L -.8/, "")),
    l: [D1, D2, D1, D2].map((m, i) => ({ d: i < 2 ? m : m.replace(/^(\d+)L 0, (\d+)F .86, 12L .86/, (_, p, q) => `${+p + 12}L 0, ${+q + 12}F .86, 27L .86`).replace(/(27L .86)(.*)$/, (_, p, q) => p + tre(15, q)), tx: i < 2 ? DAY : tre(15, DAY) })),
  }),
};
