import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { bieuDo, veChart } from "./square-chart-heart.mjs";
export const O = { x: 0.6667, tren: 12.3333, phai: 8.3333 };
// Như photo-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 18, YEN = "M23 4.3333H16.3333", DONG = `M23 4.3333H${23 - DAI}`;
/** Dấu trừ theo mốc [lúc, đường cong, đầu trái, đầu phải]. */
export const truGoc = (ds, dur) => { const theo = (f) => ds.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "); return {
  tru: { o: "19.6667 4.3333", tx: theo((a, b) => b - 23), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` },
  nghi: { o: "19.6667 4.3333", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` },
}; };
const DUR = 880, T = 290;
export default {
  y: "Dấu trừ co ngắn rồi phóng dài sang trái đẩy lùi mép khung, ba cột hạ xuống lần lượt từ phải sang trái thành bậc thang đi xuống, rồi dấu trừ thu về và các cột dâng lại",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, cao: [-2, -6.4, -2.1], tre: [90, 45, 0], nhip: [[115, "O", 1], [175, "L", 1], [325, "G", -0.14], [430, "G", 0]],
      nghieng: -2.6, keo: [-1.1, 0.5], nhipK: [[145, "O", 1], [185, "L", 1], [350, "G", -0.25], [480, "G", 0]], rut: { tren: "190L 0, 340S 2.2, 430O 3.2, 475L 3.2, 640G 0" },
    }),
    ...truGoc([[0, "L", 16.3333, 23], [160, "O", 17.3, 20.2], [195, "G", 17.3, 20.2], [340, "F", 13.2, 22.84], [430, "O", 11.8, 22.84], [475, "G", 11.8, 22.84], [645, "G", 16.8, 22.7], [770, "G", 16.3333, 22.84], [876, "L", 16.3333, 22.84], [877.6, "L", 16.3333, 23]], DUR),
  }, { tron: true }),
  ve: veChart({
    ...O, ho: netDen("nghi", YEN, 6) + netDen("tru", DONG, 6, AN), // góc khuyết của hình gốc đúng bằng khoảng hở 2 quanh dấu trừ, nên cho nó đi theo dấu
  }, (c) => net("nghi", YEN, c) + net("tru", DONG, c, AN)),
};
