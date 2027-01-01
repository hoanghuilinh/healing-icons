import { spec } from "./_td.mjs";
import goc, { gatDong } from "../ky/pen-writing-7.mjs";
const DUR = 980;
export default {
  y: "Bút cắm ngòi làm trụ, quật thân sang trái ép hai dòng chữ dồn vào lề như nén lò xo, hai dòng rung lên rồi bung ra hất cả cây bút ngã ngửa sang phải, bút lắc về thế cũ còn hai dòng co lại vừa khít",
  spec: spec(DUR, gatDong(DUR, {
    but: { r: "120S 7, 310G -25.5, 345S -23, 385S -26, 585S 17, 615L 17, 810S -3, 930G 0", tx: "120S -.5, 310G 1, 385L 1, 560O 0", ty: "120S .2, 310G .8, 385L .8, 560O .2, 640O -.6, 800S .1, 930G 0" }, thut: "1L 0",
    bat: 425, qua: [6.2, 6.4], tre: 20, xong: 860,
  }), { tron: true }),
  ve: goc.ve,
};
