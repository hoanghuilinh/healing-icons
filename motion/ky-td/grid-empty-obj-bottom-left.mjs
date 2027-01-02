import { spec } from "./_td.mjs";
import { luoiO, khungDon, veTrong, bep, O } from "../ky/grid-empty-obj-bottom-left.mjs";
const DUR = 1050;
// Bạt nhún hai nhịp: chạm ở khung hình 15 và 28, đáy võng ở 17 và 30; nhịp đầu ô chỉ nẩy khỏi miệng bạt, nhịp sau bay vọt khỏi nóc.
const L = luoiO(DUR, O, {
  a: {
    ty: "5S -1, 7S -.8, 15F 11.3333, 17O 13.2, 20F 11, 24O 2.5, 28F 11.3333, 30O 13.9, 32F 11.5, 39O -3.9, 44F .2, 47O .4, 56S 0",
    ...bep("5S 1.5, 7S .2, 11F -1.6, 13L -1.6, 15S 0, 17O 1.7, 20S 0, 22S -1.6, 24S .2, 28S 0, 30O 2, 32S 0, 34S -1.5, 35L -1.5, 38S 0, 44L 0, 46O 1.6, 56S 0"),
  },
  b: { o: "21 9.6667", r: "7L 0, 12O -11, 14L -11, 18O 6, 25S -8, 28L -8, 33O 9, 40S -3, 50S 0", ty: "15L 0, 18O -.8, 23F 0, 28L 0, 32O -1.3, 38F 0" },
  c: { o: "21 21", ty: "15L 0, 18O -.8, 23F 0, 28L 0, 32O -1.1, 38F 0", tx: "15L 0, 18O .2, 26S 0, 28L 0, 32O .35, 42S 0", r: "15L 0, 18O 6, 24S 0, 28L 0, 32O 9, 40S 0" },
}, { sai: 0.25, yen: 0.1 });
const K = khungDon(DUR, "2L 0, 8S -2, 12L -2, 15S 0, 17O -1.1333, 20S 0, 22S 1.0667, 24O -1.2, 26L -1.2, 28S 0, 30O -1.3333, 32S 0, 34S 1, 35L 1, 38O -1.2, 48S 0", "15L 0, 17O -1.1333, 20S 0, 28L 0, 30O -1.3333, 33S 0",
  "15L 0, 17O 3.5667, 20F -.3333, 24S 0, 28L 0, 30O 4.5667, 32F .1667, 36O -1.2, 47S 0", "15L 0, 17O 1.8667, 20F -.3333, 24S 0, 28L 0, 30O 2.5667, 32F .1667, 35O -1.6, 42S .3, 52S 0", "2L 0, 8S 19, 12L 19, 15S 0, 22L 0, 24O 14, 26L 14, 28S 0, 35L 0, 38O 15, 48S 0");
export default {
  y: "Bạt nhún: ô trên trái hụt chân rơi xuống khung nét đứt, khung võng như tấm bạt tung nó nẩy khỏi miệng, nó rơi lại nện sâu hơn, khung bật mạnh bắn nó vọt khỏi nóc rồi đáp phịch bẹp về chỗ, hai ô bên cạnh xóc theo từng nhịp",
  spec: spec(DUR, { ...L.bp, ...K.bp }, { tron: true }), ve: veTrong(L, K),
};
