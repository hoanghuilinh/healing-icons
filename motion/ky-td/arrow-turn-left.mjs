import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-left.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1200;
export default {
  y: "Xe drift kiểu hất đuôi: đánh đuôi ngược vào trong lấy trớn, rồi quăng mạnh cả thân trượt ngang ra ngoài cua, mũi ghì lái ngược, đuôi bắt đường quất trở lại hất mũi vọt ra bên trái, lắc thêm một cái nhỏ rồi thẳng lại",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "183.33S -3, 383.33S 0, 600S 1, 816.67S 0", x: "183.33S 2.4, 383.33S -.6, 616.67S -4.8, 833.33S .6, 1016.67S 0", y: "183.33S -1.8, 383.33S 3, 616.67S -1, 816.67S .3, 1000S 0",
    nghieng: "183.33S -12, 383.33S 17, 433.33L 17, 616.67G -9, 800S 3, 983.33S 0", gocD: "183.33S -25, 400S 27, 450L 27, 616.67G -20, 816.67S 7, 983.33S 0",
    lac: "183.33S 7, 366.67S -15, 433.33L -15, 616.67S 10, 816.67S -3, 983.33S 0"
  }, { tam: [9, 13] }), { tron: true }),
  ve: goc.ve,
};
