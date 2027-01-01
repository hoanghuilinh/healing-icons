import goc, { G } from "../ky/circle-chevron-right.mjs";
import { nhipGocTron } from "../ky/circle-chevron-down.mjs";
export default {
  y: "Như hích vai mở cửa kẹt: cú đầu thử nhẹ, vòng nhích rồi trả, dấu lùi sát vách sau khép nhọn lại, húc cú thứ hai làm vòng bẹp dí và văng hẳn sang phải, dấu bè ra trượt theo, rồi cả hai lê về",
  spec: nhipGocTron(G, 1020, [{
    tien: "120S -1.7, 245S 3.7, 300S 4.3, 445S -3.9, 475L -3.9, 590S 4.1, 700S 8.2, 730L 8.2, 920S -.5, 1005G 0",
    m: "120S 10, 245S -8, 300S 8, 445S -16, 475L -16, 580S -16, 660S 19, 725S 12, 920S -5, 1005G 0",
  }], {
    h: 0,
    dat: "235L 0, 310S 1, 440S 0, 578L 0, 702S 5.1, 730L 5.1, 920S -.45, 1005G 0",
    doc: "235L 0, 310S -.035, 440S 0, 578L 0, 645S -.08, 725S -.05, 920S .02, 1005G 0",
    ngang: "235L 0, 310S .025, 440S 0, 578L 0, 645S .06, 725S .035, 920S -.015, 1005G 0",
  }),
  ve: goc.ve,
};
