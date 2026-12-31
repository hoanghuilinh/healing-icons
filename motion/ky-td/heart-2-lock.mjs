import { spec } from "./_td.mjs";
import goc, { khoaTim } from "../ky/heart-2-lock.mjs";
const DUR = 1000, T = 580;
export default {
  y: "Khoá nhún xuống siết quả tim rồi bật ngửa ra, càng mở toang, tim được thả bung ra đập thình thịch hai nhịp to, khoá rơi sập lại bóp nghẹt tim đang giữa nhịp, giật nó ngả hẳn về phía khoá, rồi tim nở về cỡ cũ",
  spec: spec(DUR, khoaTim(DUR,
    { sx: `130O .91, 160L .91, 310O 1.15, 425G .98, 495O 1.1, ${T}L 1.05, ${T + 80}O .84, ${T + 225}G 1.05, ${T + 350}G 1`, sy: `130O .87, 160L .87, 310O 1.2, 425G .95, 495O 1.14, ${T}L 1.08, ${T + 80}O .8, ${T + 225}G 1.07, ${T + 350}G 1`, r: `160L 0, 310O -7, 425G -3, 495O -7, ${T}L -5, ${T + 80}O 12, ${T + 225}G -2.5, ${T + 350}G 0` },
    { tx: `130G 0, 330O 1.6, ${T - 125}G 1.5, ${T}F 0`, ty: `130O .3, 330O -1.4, ${T - 125}G -1.2, ${T}F 0`, r: `130G 0, 330O 11, ${T - 125}G 10, ${T}F 0`, sy: `130O .8, 290O 1.05, 410G 1, ${T}L 1, ${T + 70}O .8, ${T + 235}P 1`, sx: `130O 1.06, 290O .97, 410G 1, ${T}L 1, ${T + 70}O 1.07, ${T + 235}P 1` },
    { r: `125G 0, 340P 50, ${T - 125}G 46, ${T}F 0`, ty: `125G 0, 310O -.7, ${T - 125}G -.7, ${T}F 0` },
  ), { tron: true }),
  ve: goc.ve,
};
