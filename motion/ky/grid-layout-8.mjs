import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
import { doi } from "./grid-layout-4.mjs";
import { vachKhoet } from "./grid-layout-3.mjs";
// Ba máng: trái liền một tấm, giữa có cần gạt g (vạch y 14,33), phải có cần gạt p (vạch y 9,67). Ở Fill cần gạt là khe trắng giữa hai tấm.
const KHUNG = "M19.6667 3.6667H4.3333C3.597 3.6667 3 4.2636 3 5V19C3 19.7364 3.597 20.3333 4.3333 20.3333H19.6667C20.4031 20.3333 21 19.7364 21 19V5C21 4.2636 20.4031 3.6667 19.6667 3.6667Z";
const MANG = (x) => [x, 2.6667, x + 5.3333, 21.3333], tam = (x) => oBo(MANG(x), 2.3333), cat = (part, x, giua) => vachKhoet(part, MANG(x), giua);
const [G0, G1] = cat("g", 9.3333, 15), [P0, P1] = cat("p", 16.6667, 9);
const vach = (c) => net("dung", "M9 3.6667V20.3333", c) + net("dung", "M15 3.6667V20.3333", c) + net("p", "M15 9.6667H21", c) + net("g", "M9 14.3333H15", c);
const dac = (bo, x, id, c) => khoet(bo, mang("dung", tam(x), c), id);
export const VE = {
  outline: vach(2) + net("dung", KHUNG),
  "outline-duo": mo(0.3, mang("ng", "M15 14.3333H9V20.3333H15Z", 2), mang("np", "M15 3.6667H19.6667C20.4025 3.6667 21 4.2641 21 5V9.6667H15V3.6667Z", 2)) + net("dung", KHUNG) + vach(1),
  fill: dac(P0, 16.6667, "a", 2) + dac(G1, 9.3333, "b", 2) + dac(P1, 16.6667, "c") + dac(G0, 9.3333, "d") + mang("dung", tam(2)),
  "fill-duo": mo(0.4, dac(P0, 16.6667, "a", 2), dac(G1, 9.3333, "b", 2)) + dac(P1, 16.6667, "c") + dac(G0, 9.3333, "d") + mang("dung", tam(2)),
};
/** g, p: cần giữa, cần phải chạy bao nhiêu (dương là xuống), đếm bằng khung 60 Hz; root: cả bàn. */
export const banTron = (dur, g, p, root = {}) => spec(dur, {
  root: Object.fromEntries(Object.entries({ o: "12 21.3333", ...root }).map(([k, m]) => [k, k === "o" ? m : k60(m)])), dung: { o: "12 12" },
  g: { o: "12 12", ty: k60(g) }, p: { o: "12 12", ty: k60(p) }, ng: { o: "12 20.3333", sy: k60(doi(g, -1 / 6, 1)) }, np: { o: "18 3.6667", sy: k60(doi(p, 1 / 6, 1)) },
});
export default {
  y: "Bàn trộn âm: cần gạt giữa đẩy lên từng nấc, khựng, ba nấc, trong lúc cần gạt phải tụt một mạch xuống đáy làm cả bàn lún, rồi hai cần được thả vuốt ngược về chỗ",
  spec: banTron(950, "4S .8, 8O -2.2, 12L -2.2, 16O -4.5, 20L -4.5, 24O -6.9, 31L -6.9, 41S .7, 50S 0", "4S -.8, 6L -.8, 23F 6.3, 31L 6.3, 41S -.7, 50S 0", {
    ty: "8L 0, 10O .5, 13S 0, 15L 0, 17O .5, 20S 0, 22L 0, 25O 1.5, 31S 0, 39L 0, 42O -.7, 50S 0", sy: "22L 1, 25O .95, 31S 1", sx: "22L 1, 25O 1.03, 31S 1",
  }), ve: VE,
};
