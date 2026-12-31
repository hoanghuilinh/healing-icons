import { spec } from "./_td.mjs";
import goc, { bomTim } from "../ky/heart-2-plus.mjs";
const DUR = 980;
export default {
  y: "Dấu cộng vặn ngược lấy đà, quay một phần tư vòng bơm tim phồng lên một nấc, quay tiếp phần tư nữa bơm tim phồng to nhổng hẳn lên, dấu cộng bị đẩy bật ra ngoài, tim xả hơi xẹp quá một chút rồi về cỡ cũ",
  spec: spec(DUR, bomTim(DUR,
    { sx: "120O .91, 255L .91, 360O 1.05, 425G 1.02, 460L 1.02, 590O 1.18, 635L 1.18, 810G .96, 925G 1", sy: "120O .88, 255L .88, 360O 1.07, 425G 1.035, 460L 1.035, 590O 1.2, 635L 1.2, 810G .95, 925G 1", r: "255L 0, 360O -2, 460L -2, 590O -7, 635L -7, 810G 1.5, 925G 0" },
    { r: "110O -28, 135L -28, 325S 92, 365L 92, 545S 186, 760G 180", s: "110O .82, 135L .82, 325S 1.08, 385G .95, 545S 1.2, 620L 1.2, 795G .94, 910G 1", tx: "135L 0, 325S .5, 365L .5, 590S 1.6, 635L 1.6, 800G -.2, 915G 0", ty: "135L 0, 325S .2, 365L .2, 590S .7, 635L .7, 800G 0" },
  ), { tron: true }),
  ve: goc.ve,
};
