import { spec } from "./_td.mjs";
import goc from "../ky/copy-2.mjs";
// Hai vòng xoáy: tx, ty lệch nhau một phần tư vòng.
export default {
  y: "Lau bảng xoáy tròn: tờ trước xoa thành vòng rộng trên tờ sau, tờ sau bị cuốn theo trễ một nhịp, xoay lệch dần rồi tuột khỏi tay văng lên trên, chao một cái và rơi về chỗ",
  spec: spec(1000, {
    truoc: { o: "14 14", tx: "95S 2, 235S -4.6, 375S 2.6, 515S -4.6, 690S .5, 820G 0", ty: "165S 2.8, 305S -1.3, 445S 2.8, 585S -.8, 720G 0", r: "95S 3, 235S -5, 375S 5, 515S -5, 690S 1, 820G 0" },
    sau: { o: "10 10", tx: "240L 0, 440S 2.6, 560L 2.6, 800S -.3, 920G 0", ty: "240L 0, 450S .6, 620S -4.4, 660L -4.4, 790F 0, 840O -.3, 930G 0", r: "240L 0, 420S 5, 480L 5, 630S -13, 660L -13, 790F 3, 900G 0" },
  }),
  ve: goc.ve,
};
