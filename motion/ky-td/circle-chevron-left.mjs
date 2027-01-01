import goc, { G, toGiay } from "../ky/circle-chevron-left.mjs";
import { nhipGocTron } from "../ky/circle-chevron-down.mjs";
import { doc } from "./_td.mjs";
const DUR = 1000, DAT = "90L 0, 225S -1.8, 250L -1.8, 540S 4.3, 580L 4.3, 860S -.35, 985G 0", D = doc("x", DAT, DUR);
const X = doc("x", "190S 2.1, 235L 2.1, 470S -3.7, 560L -3.7, 850S .3, 985G 0", DUR);
export default {
  y: "Như lật trang sách khổ lớn: dấu góc dạt sang phải kéo vòng ngả theo, được nhấc vòng qua đỉnh, cánh mềm rê lại phía sau, úp phập sang trái, ngọn vỗ vào thành lôi cả vòng trượt sang, rồi trôi về",
  spec: nhipGocTron(G, DUR, [toGiay(DUR, {
    x: (t) => X(t) - D(t),
    y: "190S 1.5, 235L 1.5, 355S -2.5, 475S .3, 560L .3, 850S 0",
    r: "190S 13, 235L 13, 355S 7, 475S -12, 570S 0, 1000L 0",
    m: "190S 6, 235L 6, 350S -9, 500S 10, 560L 10, 850S -4, 985G 0",
    c: "190S 0, 235L 0, 350S -12, 440S -6, 535S 17, 690S -6, 850S 2, 985G 0",
    cr: "235S 0, 340S -7, 475S 6, 590S 0",
  })], {
    h: 180,
    dat: DAT,
    doc: "440L 0, 540S .05, 570L .05, 860S -.02, 985G 0",
    ngang: "440L 0, 540S -.04, 570L -.04, 860S .015, 985G 0",
  }),
  ve: goc.ve,
};
