import goc, { G } from "../ky/circle-chevron-expand-2.mjs";
import { nhipGocTron } from "../ky/circle-chevron-down.mjs";
import { doc } from "./_td.mjs";
const DUR = 1040, DAT = "265L 0, 400S 3.9, 445L 3.9, 645S -2.9, 680L -2.9, 890S .3, 1025G 0", D = doc("x", DAT, DUR);
const theo = (dau, moc) => { const f = doc("x", moc, DUR); return (t) => f(t) + dau * D(t); };
export default {
  y: "Như người kẹt trong thùng đạp từng bên: góc trên hích khuỷu hất cả vòng văng chéo lên, góc dưới co hết cỡ rồi đạp ngược kéo vòng văng xuống phía kia, cả hai chống căng vòng, rồi vòng trôi về",
  spec: nhipGocTron(G, DUR, [{
    tien: theo(1, "150S -1.8, 170L -1.8, 310S 1.4, 400S 1.52, 530L 1.52, 645S 2.12, 675L 2.12, 890S -.3, 1025G 0"),
    ma: "150S 20, 170L 20, 310S -16, 430S -4, 675L -4, 890S 3, 1025G 0",
    mb: "150S -10, 170L -10, 310S 12, 430S -4, 675L -4, 890S 3, 1025G 0",
  }, {
    tien: theo(-1, "150S .7, 170L .7, 350S -2.4, 440L -2.4, 590S 1.4, 645S 2.1, 675L 2.1, 890S -.3, 1025G 0"),
    ma: "170S 0, 350S 24, 440L 24, 600S -16, 680S -4, 890S 3, 1025G 0",
    mb: "350S 0, 435L 0, 590S 10, 680S -4, 890S 3, 1025G 0",
  }], {
    h: 315,
    dat: DAT,
    doc: "500L 0, 640S .09, 675L .09, 890S -.03, 1025G 0",
    ngang: "500L 0, 640S -.06, 675L -.06, 890S .02, 1025G 0",
  }),
  ve: goc.ve,
};
