import { doc } from "./_td.mjs";
import { k60 } from "../ky/repeat-2.mjs";
import { gonMoc, nutCua } from "../ky/arrow-trend-down.mjs";
import { beNuoc } from "../ky/grid-layout-rows-3.mjs";
const DUR = 1100, G = k60("6S -4, 17S 16, 21S 19, 25S 18, 34F 0, 39O -6.5, 45F 0, 49O 2.2, 54F 0"), f = doc("r", G, DUR), RAD = Math.PI / 180, nut = nutCua(G);
// Bể lăn trên góc bo bán kính 2,3333: nghiêng phải quanh tâm góc dưới phải (19; 19,6667), nghiêng trái quanh tâm góc dưới trái, nên đáy luôn chạm đúng sàn.
const tx = (t) => { const g = f(t) * RAD; return 2.3333 * g + (g < 0 ? 14 * (Math.cos(g) - 1) : 0); }, ty = (t) => Math.min(0, 14 * Math.sin(f(t) * RAD));
export default {
  y: "Bể chổng góc: cả bể bị hích nghiêng đứng chới với trên góc dưới phải, nước dồn hết một bên, suýt đổ rồi sập phịch về sàn, chồm sang góc trái, nước dềnh lên vỗ ngược từ vách này sang vách kia rồi lặng",
  ...beNuoc(DUR, {
    root: { o: "19 19.6667", r: G, tx: gonMoc(tx, DUR, 0.02, nut), ty: gonMoc(ty, DUR, 0.02, nut) },
    p: "7S 4, 17S -10, 23S -11, 29S -11, 39S 11, 47S -8, 55S 4, 61S 0", q: "8S 3, 19S -11, 25S -11, 31S -10, 41S 10.5, 49S -7, 57S 3, 63S 0",
    pty: "34L 0, 37O -.9, 42S .5, 48S 0", qty: "34L 0, 38O -.9, 43S .5, 49S 0",
  }),
};
