import { spec } from "./_td.mjs";
import { pip } from "../ky/pict-in-pict-bottom-left.mjs";
import goc, { G, cheo } from "../ky/pict-in-pict-top-right.mjs";
const DUR = 1200;
// Mọi thứ đi dọc đường chéo: số dương là xuống góc dưới trái.
export default {
  y: "Cửa sổ nhỏ rơi vào lòng khung, mũi tên tâng quả thứ nhất nhẹ cho nó nẩy lên lật một phần tư vòng, đón quả rơi thứ hai lún sâu cả khung, rồi sút nó vọt ra quá góc xoay thêm nửa vòng, nó lơ lửng rồi rơi lại đúng ổ",
  spec: spec(DUR, pip(DUR, G, {
    cua: { o: "16.6667 7.3333", deu: 90, ...cheo("83.33S -.8, 100L -.8, 233.33F 2.6, 283.33O 3.1, 300L 3.1, 416.67O .3, 433.33L .3, 550F 2.5, 616.67O 4.2, 650L 4.2, 783.33O -5.4, 833.33L -5.4, 1000G .3, 1133.33G 0"), r: "316.67L 0, 450S 90, 650L 90, 883.33S 274, 1016.67G 269, 1133.33G 270" },
    rong: "183.33L 0, 233.33F -.5, 283.33O -1, 300L -1, 350S 0, 500L 0, 550F -.5, 616.67O -1.5, 650L -1.5, 700S 0", cao: "183.33L 0, 233.33F -.5, 283.33O -1, 300L -1, 350S 0, 500L 0, 550F -.5, 616.67O -1.5, 650L -1.5, 700S 0", heDoc: null, heNgang: null,
    ten: {
      ...cheo("66.67L 0, 150S .6, 183.33L .6, 233.33F 1.3, 283.33O 1.6, 300L 1.6, 400O -.4, 483.33S .6, 500L .6, 550F 1.5, 616.67O 2.6, 650L 2.6, 766.67O -4, 833.33L -4, 1000G .3, 1133.33G 0", "x", "y"),
      ngan: "66.67L 0, 150S .6, 233.33L .6, 283.33O 1.2, 300L 1.2, 400O -.4, 483.33S .6, 550L .6, 616.67O 1.7, 650L 1.7, 766.67O -1.3, 833.33L -1.3, 1016.67G 0", cup: "233.33L 0, 283.33O -5, 300L -5, 400O 5, 483.33S 0, 550L 0, 616.67O -9, 650L -9, 766.67O 9, 833.33L 9, 1000G 0",
    },
    khung: cheo("183.33L 0, 233.33F .7, 283.33O 1, 300L 1, 500S 0, 550F .95, 616.67O 2, 650L 2, 766.67O -3.2, 833.33L -3.2, 1000G .3, 1133.33G 0"),
  }), { tron: true }),
  ve: goc.ve,
};
