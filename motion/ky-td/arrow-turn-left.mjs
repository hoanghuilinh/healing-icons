import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-left.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1200;
export default {
  y: "Xe drift kiểu hất đuôi: đánh đuôi ngược vào trong lấy trớn, rồi quăng mạnh cả thân trượt ngang ra ngoài cua, mũi ghì lái ngược, đuôi bắt đường quất trở lại hất mũi vọt ra bên trái, lắc thêm một cái nhỏ rồi thẳng lại",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "180S -3, 390S 0, 600S 1, 820S 0", x: "180S 1.6, 390S -.6, 610S -4.8, 830S .6, 1010S 0", y: "180S -1.8, 390S 3, 610S -1, 820S .3, 1000S 0",
    nghieng: "180S -9, 390S 17, 440L 17, 610G -9, 800S 3, 980S 0", gocD: "190S -18, 400S 27, 450L 27, 615G -20, 810S 7, 990S 0",
    lac: "180S 7, 370S -22, 440L -22, 620S 10, 810S -3, 980S 0"
  }, { tam: [9, 13] }), { tron: true }),
  ve: goc.ve,
};
