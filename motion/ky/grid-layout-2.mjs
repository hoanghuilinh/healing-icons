import { spec, mang, mo, khoet } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { luoiO, oBo, nhan } from "./grid-empty-obj-bottom-left.mjs";
import { vachKhoet } from "./grid-layout-3.mjs";
// Hàng trên: a rộng, b hẹp; hàng dưới: c hẹp, d rộng. Khe là cánh cửa: hai ô hai bên khe chung một dãy mốc nên khe không đổi bề rộng.
const A = 3.6667, B = 20.3333, o = (xa, xb, xc, xd, y1 = 9.6667, y2 = 14.3333) => ({ a: [A, A, xa, y1], b: [xb, A, B, y1], c: [A, y2, xc, B], d: [xd, y2, B, B] });
const O = o(11.6667, 15.6667, 8.3333, 12.3333), OD = o(12.3333, 15.6667, 8.3333, 11.6667, 10.3333, 13.6667), HANG = { a: [2.6667, 10.6667], b: [2.6667, 10.6667], c: [13.3333, 21.3333], d: [13.3333, 21.3333] };
// Hai bản tô: mỗi ô là cả hàng bị mặt nạ xén ở khe; mặt nạ trượt theo khe (và đi theo ô) nên không cần nấc.
const tam = (mep, n, c) => { const [y0, y1] = HANG[n], truoc = "ac".includes(n); return khoet(vachKhoet("m" + n, [2.6667, y0, 21.3333, y1], mep + (truoc ? 1 : -1), { doc: true })[truoc ? 0 : 1], mang(n, oBo([2.6667, y0, 21.3333, y1], 2.3333), c), n); };
/** tren, duoi: khe hàng trên, hàng dưới chạy bao nhiêu (dương là sang phải); them: kênh riêng của từng ô. */
export const cuaLua = (dur, tren, duoi, them) => {
  const L = luoiO(dur, O, { a: { x1: tren, ...them.a }, b: { x0: tren, ...them.b }, c: { x1: duoi, ...them.c }, d: { x0: duoi, ...them.d } }, { rieng: { "outline-duo": OD }, sai: 0.38, yen: 0.2 });
  return {
    spec: spec(dur, { ...L.bp, ...Object.fromEntries([..."abcd"].map((n) => ["m" + n, { o: "12 12", up: n, tx: k60("ab".includes(n) ? tren : duoi) }])) }, { tron: true }),
    ve: {
      outline: L.net("bc", 2) + L.net("ad"), "outline-duo": mo(0.3, L.nen("ad", 2, "outline-duo")) + L.net("abcd", 1, "outline-duo"),
      fill: tam(15.3333, "b", 2) + tam(8.6667, "c", 2) + tam(12.6667, "a", 1) + tam(11.3333, "d", 1), "fill-duo": mo(0.4, tam(14.6667, "b", 2), tam(9.3333, "c", 2)) + tam(12.6667, "a", 1) + tam(11.3333, "d", 1),
    },
  };
};
const xo = "16L 0, 20O -1.7, 23L -1.7, 33S .5, 43S 0", day = { tx: xo }, day2 = { tx: "18L 0, 22O 1.7, 25L 1.7, 35S -.5, 45S 0" }, tren = "6S 1, 7L 1, 17S -4.6, 22L -4.6, 34S .7, 43S 0";
/** Cả dãy mốc muộn hơn k khung hình, đổi chiều: hàng dưới bắt chước hàng trên. */
export const soi = (s, k = 2) => nhan(-1, s.replace(/([\d.]+)(?=[OGFPSL] )/g, (n) => +n + k));
export default {
  y: "Hai cửa lùa: khe hàng trên vụt sang trái, khe hàng dưới vụt sang phải, lướt qua nhau ở giữa, ô cuối bị ép dẹp đập vào vách làm cả hàng xô theo, rồi hai cửa lùa trả về chỗ",
  ...cuaLua(900, tren, soi(tren), { a: day, b: day, c: day2, d: day2 }),
};
