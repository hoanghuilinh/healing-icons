import { moLa } from "../ky/scale-from-bottom-left.mjs";
export default {
  y: "Lá non bung ra: ô ở góc dưới trái nén mình xuống gốc, rồi ngọn nhọn đâm chéo vọt lên phải, hai mép xoè cong theo sau thành chiếc lá, đội cạnh trên và cạnh phải của khung vồng hẳn ra ngoài, lôi cả hình nhấc chéo lên một chút, lá rút về góc thì hình rơi lại, hai cạnh khung bật lõm rồi thẳng lại",
  ...moLa(1000, {
    ngon: "140S -2, 170L -2, 385S 9, 530L 9, 800S -.8, 930S 0", goc: "140S -1.6, 200L -1.6, 450S 5.5, 530L 5.5, 800S -.64, 930S 0",
    doi: "530L 0, 745S -.5, 880S 0", vong: 0.75, xoe: 2.7, xa: 9, nac: [0.42, 0.36, 0.36],
    khung: { tx: "300L 0, 430S 1.8, 535L 1.8, 745S -.3, 880S 0", ty: "300L 0, 430S -1.8, 535L -1.8, 745S .3, 880S 0" },
  }),
};
