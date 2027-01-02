import { spec, net, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { oBo, nhan } from "./grid-empty-obj-bottom-left.mjs";
// Bốn ô a (trên trái), b (trên phải), c (dưới phải), d (dưới trái). Sau đúng hai nhịp (nửa vòng) mỗi ô ngồi chỗ ô chéo của mình: cùng màu ở cả 4 style.
export const CHO = { a: [3.6667, 3.6667], b: [14.3333, 3.6667], c: [14.3333, 14.3333], d: [3.6667, 14.3333] }, HOP = Object.fromEntries(Object.entries(CHO).map(([n, [x, y]]) => [n, [x, y, x + 6, y + 6]])), tam = (n) => CHO[n].map((v) => +(v + 3).toFixed(4)).join(" ");
const vien = (ten, c = 1) => [...ten].map((n) => net(n, oBo(HOP[n]), c)).join(""), ruot = (ten, c) => [...ten].map((n) => mang(n, oBo(HOP[n]), c)).join(""), dac = (ten, c = 1) => [...ten].map((n) => mang(n, oBo(HOP[n].map((v, i) => v + (i < 2 ? -1 : 1)), 2.3333), c)).join("");
/** Vòng dắt tay: cả bốn ô đi trên một đường tròn (di: góc đã đi) mà vẫn đứng thẳng, nên lúc đi chéo góc này lách qua góc kia không đâm nhau; nga: ô ngả; giam: cả sân lún. Mốc đếm bằng khung 60 Hz. */
export const vongDat = (dur, di, nga, giam, them = {}) => spec(dur, {
  root: { o: "12 12", ty: k60(giam) }, q: { o: "12 12", deu: 180, r: k60(di) },
  // Góc của ô = trừ góc đã đi cộng góc ngả: hai lớp vì mỗi lớp một dãy mốc riêng.
  ...Object.fromEntries(Object.keys(CHO).map((n) => [n, { o: tam(n), up: "q", deu: 90, r: nga, ...Object.fromEntries(Object.entries(them).map(([k, v]) => [k, k60(v)])) }])),
}, { tron: true });
export const VE = { outline: vien("bd", 2) + vien("ac"), "outline-duo": mo(0.3, ruot("abcd", 2)) + vien("abcd"), fill: dac("bd", 2) + dac("ac"), "fill-duo": mo(0.4, dac("bd", 2)) + dac("ac") };
const DI = "6S -9, 18S 93, 21S 90, 24L 90, 36S 184, 40S 178.5, 45S 180";
export default {
  y: "Nhảy vuông: bốn ô dắt nhau bước vòng quanh sân sang chỗ kế, người vẫn đứng thẳng, giậm chân một cái lún cả sân, bước tiếp nhịp hai rồi giậm lần nữa, xong thì hai ô chéo đã đổi hẳn chỗ cho nhau",
  spec: vongDat(900, DI, k60(nhan(-1, DI)), "15L 0, 19F 1.1, 24O 0, 33L 0, 37F 1.3, 44O 0", { sy: "15L 1, 19F .86, 24O 1, 33L 1, 37F .84, 43O 1.03, 48S 1", sx: "15L 1, 19F 1.07, 24O 1, 33L 1, 37F 1.08, 43O .98, 48S 1" }),
  ve: VE,
};
