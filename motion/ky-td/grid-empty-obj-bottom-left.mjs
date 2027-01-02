import { spec } from "./_td.mjs";
import { luoiO, khungDon, veTrong, bep, O } from "../ky/grid-empty-obj-bottom-left.mjs";
const DUR = 1000;
// Lúc bay về ô a lộn một phần tư vòng nên từ khung hình 46 trái của ô là nóc, phải là đáy.
const L = luoiO(DUR, O, {
  a: {
    ty: "6S -1, 9S -.8, 18F 11.3333, 21O 13.6, 25S 12.6, 29S 13.9, 31F 12, 40O -4.1, 47F .2, 50O .5, 57S 0", r: "32L 0, 46S 90",
    ...bep("6S 1.5, 9S .2, 14F -1.6, 18L -1.6, 21O 1.7, 25S -.9, 29S 1.7, 32F -1.6, 36L -1.6, 40S 0"), x0: "6S -1, 9S -.1333, 14F 1.0667, 18L 1.0667, 21O -1.1333, 25S .6, 29S -1.1333, 32F 1.0667, 36L 1.0667, 40S 0, 46S 0, 49O 1.5, 57S 0",
  },
  b: { o: "21 9.6667", r: "8L 0, 15O -12, 19L -12, 24O 14, 32S 0, 41O -10, 46L -10, 56S 0", tx: "19L 0, 24O 1.6, 32S 0", ty: "19L 0, 24O -2.4, 31F 0" },
  c: { o: "21 21", ty: "19L 0, 23O -1.1, 29F 0", tx: "19L 0, 23O 1.7, 34S .5, 44S 0", r: "19L 0, 23O 16, 31S 0" },
}, { sai: 0.2, yen: 0.08 });
const K = khungDon(DUR, "3L 0, 9S -2.2, 18L -2.2, 21O -1.1333, 25S .6, 29S -1.1333, 31L -1.1333, 33O -2, 35L -2, 46S 0", "18L 0, 21O -1.1333, 25S .6, 29S -1.1333, 31S -.4, 37S 0",
  "18L 0, 21O 3.9667, 25S .3667, 29S 4.2667, 31F 1.1, 34O -.8, 46S 0", "18L 0, 21O 2.2667, 25S 1.2667, 29S 2.5667, 31F .6667, 34O -1.4, 42S .3, 52S 0", "3L 0, 9S 19, 18L 19, 21O 0, 31L 0, 33O 17, 35L 17, 46S 0");
export default {
  y: "Tụt chân: ô trên trái rơi thõng xuống hố, khung nét đứt há rộng đón, võng lún hẳn ra ngoài đáy như tấm bạt, rồi tung kẻ lọt hố bay vọt khỏi nóc, lộn một phần tư vòng trên không và đáp phịch về chỗ",
  spec: spec(DUR, { ...L.bp, ...K.bp }, { tron: true }), ve: veTrong(L, K),
};
