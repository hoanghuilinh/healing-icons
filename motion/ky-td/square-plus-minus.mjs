import { spec } from "./_td.mjs";
import goc from "../ky/square-plus-minus.mjs";
const DUR = 940;
export default {
  y: "Ô vuông lún xuống rồi nhảy nghiêng lên cao, nét đứng của dấu cộng tuột lại rơi xuống dấu trừ nên cộng trừ đổi vai, ô vuông đáp phập xuống bẹt ra và hất nét đứng bật vọt về chỗ cũ",
  spec: spec(DUR, {
    o: { o: "12 21.3333", ty: "120L 0, 285O -3.7, 430F 0, 520L 0, 610O -1.3, 710F 0", r: "120L 0, 285O -13, 430L 3, 560G 5, 720G -1, 860G 0", sy: "100S .86, 130L .87, 210O 1.1, 330L 1, 430L 1.05, 485O .78, 520L .8, 610S 1.07, 720L .95, 860G 1", sx: "100S 1.07, 130L 1.065, 210O .95, 330L 1, 430L .97, 485O 1.12, 520L 1.1, 610S .96, 720L 1.03, 860G 1" },
    dung: { o: "12 9.6667", up: "o", ty: "130L 0, 290F 4.6667, 495L 4.6667, 610S -.3, 690L -.2, 780F .15, 870G 0", sy: "130L 1, 230L 1.16, 290L 1.1, 340O .9, 495L .92, 560S 1.16, 610G 1.04, 690L 1, 780L 1, 820O .92, 890G 1" },
    tren: { o: "12 9.6667", up: "o", ty: "215L 0, 330O -2.2, 495L -2, 600S .7, 720G 0", sx: "215L 1, 330O 1.2, 495L 1.12, 600S .84, 760G 1" },
    duoi: { o: "12 16.3333", up: "o", ty: "235L 0, 290O -1.4, 340O -1.8, 495L -2, 600S .6, 740G 0", sx: "265L 1, 340O .82, 495L 1, 600S 1.25, 770G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
