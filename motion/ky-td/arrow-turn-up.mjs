import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-up.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1250;
export default {
  y: "Rắn hổ mang nghe sáo: rụt đầu, trườn ngang ra hẳn ngoài khung bên trái với cái đuôi ngoe nguẩy, ngóc phắt đầu lên cao quá khung, bành mang rồi lắc lư sang trái sang phải một lượt, sau đó xẹp mang hạ đầu lùi về chỗ",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "160S -4, 340L -4.5, 470F 3.4, 530O 4.8, 830S 4.2, 1010S -1.2, 1170S 0", x: "150S 2.6, 340G -4.2, 600S -3.6, 830S -3, 1040S .5, 1190S 0",
    duoi: "150S 1, 310S -3.6, 455G 2.4, 830S 1.6, 1030S -.6, 1180S 0", gocM: "160S 5, 320G -14, 350L -14, 475F 3, 545O 9, 690S -10, 830S 7, 1000S -3, 1160S 0",
    lac: "475L 0, 600S 7, 740S -8, 880S 4, 1030S 0",
    gocD: "150S 3, 235S -14, 325S 8, 415S -9, 520S 4, 680S -3, 850S 0", cup: "340L 0, 440F 10, 520O -13, 830L -11, 980S 4, 1150S 0",
  }), { tron: true }),
  ve: goc.ve,
};
