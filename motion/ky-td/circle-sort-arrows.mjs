import goc, { doiCho } from "../ky/circle-sort-arrows.mjs";
import { quay, deu } from "../ky/circle-dashed-clock.mjs";
import { muot } from "../ky/circle-open-arrow-up-right.mjs";
import { spec, ghi } from "./_td.mjs";
const DUR = 1060, vong = (a, b, c) => ghi(quay([[0, 0], [170, -18, muot], [a, -18, muot], [b, 366, (u) => deu(u, 0.24)], [c, 360, muot], [DUR, 360, muot]]), DUR);
export default {
  y: "Vòng nhún xuống rồi tung cả mâm lên cao, hai tam giác thay nhau bay vòng ngoài, đổi chỗ hai lượt trọn một vòng như tung hứng trên không, mâm rơi xuống lún đỡ cả hai rồi nẩy về",
  spec: spec(DUR, doiCho(DUR, {
    tren: { quanh: vong(205, 655, 830), xa: "170S 2.8, 205L 2.8, 340S 5.4, 440S 3.4, 560S 2.9, 660S 3.5, 820S 3, 930G 3.1", lat: "205L 0, 340S -24, 560S -16, 670S 6, 820S 0" },
    duoi: { quanh: vong(225, 675, 850), xa: "170S 2.8, 225L 2.8, 340S 2.9, 450S 3.4, 575S 5.4, 685S 3.5, 840S 3, 940G 3.1", lat: "225L 0, 350S -16, 575S -24, 695S 6, 840S 0" },
    x: "205L 0, 340S 1.8, 560S -1.8, 700S .3, 840G 0", y: "170S 1.6, 205L 1.6, 430O -4.7, 470L -4.6, 655F 1, 715O 2.4, 860S -.7, 980G 0",
  }), { tron: true }),
  ve: goc.ve,
};
