import { spec } from "./_td.mjs";
import goc, { cong } from "../ky/window-plus.mjs";
import { boGoc } from "../ky/window-minus.mjs";
const DUR = 920;
export default {
  y: "Dấu cộng thu lại vặn ngược làm cửa sổ co vào, rồi bật to xoay một phần tư vòng: cửa sổ bung rộng sang hai bên trước, cao lên sau như được phóng to, hai chấm nháy lần lượt, rồi thu về vừa khít",
  spec: spec(DUR, {
    ...boGoc(DUR, {
      trai: "145O 1.9, 190L 1.9, 385S -2.7, 460L -2.7, 625G .7, 780G 0", phai: "145O -1.9, 190L -1.9, 385S 2.7, 460L 2.7, 625G -.7, 780G 0",
      tren: "145O .4, 215L .4, 440S -2.9, 490L -2.9, 660G .7, 810G 0", day: "145O -1.4, 205L -1.4, 440S 2.8, 490L 2.8, 660G -.7, 810G 0", n1: 280, n2: 360, nay: 1.1,
    }),
    ...cong({ r: "145O -32, 190L -32, 400S 100, 560G 86, 730G 90", s: "145O .75, 190L .75, 380S 1.2, 465L 1.2, 640G .94, 790G 1", ty: "145O .6, 190L .6, 380S -.2, 640G 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
