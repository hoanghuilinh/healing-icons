import { spec } from "./_td.mjs";
import goc, { bomTim } from "../ky/heart-2-plus.mjs";
const DUR = 980;
export default {
  y: "Dấu cộng vặn ngược lấy đà, quay một phần tư vòng bơm tim phồng lên một nấc, quay tiếp phần tư nữa bơm tim phồng to nhổng hẳn lên, dấu cộng bị đẩy bật ra ngoài, tim xả hơi xẹp quá một chút rồi về cỡ cũ",
  spec: spec(DUR, bomTim(DUR,
    { sx: "130O .91, 160L .91, 320O 1.05, 385G 1.02, 555O 1.18, 600L 1.18, 790G .96, 910G 1", sy: "130O .88, 160L .88, 320O 1.07, 385G 1.035, 555O 1.2, 600L 1.2, 790G .95, 910G 1", r: "160L 0, 320O -2, 385L -2, 555O -7, 600L -7, 790G 1.5, 910G 0" },
    { r: "130O -28, 155L -28, 345S 92, 385L 92, 565S 186, 760G 180", s: "130O .82, 155L .82, 320O 1.08, 385G .95, 555O 1.2, 600L 1.2, 780G .94, 900G 1", tx: "155L 0, 320O .5, 385L .5, 555O 1.6, 600L 1.6, 780G -.2, 900G 0", ty: "155L 0, 320O .2, 385L .2, 555O .7, 600L .7, 780G 0" },
  ), { tron: true }),
  ve: goc.ve,
};
