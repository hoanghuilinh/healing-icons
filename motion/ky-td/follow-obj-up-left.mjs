import goc, { bo } from "../ky/follow-obj-up-left.mjs";
const DUR = 1160;
export default {
  y: "Ô vuông nghiêng tới trêu mũi tên rồi lạch bạch bước lùi hẳn ra ngoài góc, mũi tên như con sâu đo bò đuổi theo, vươn đầu rồi co đuôi lên, bước thứ ba rướn dài nhất chọc trúng ô, ô khựng lại rồi lao ngược về húc mũi tên văng dài về chỗ",
  spec: bo(DUR, {
    mui: "145S -3, 260L -3, 335O 2.4, 410L 2.4, 485O 5.4, 555L 5.4, 645F 9, 712L 9, 785L 4.2, 900O -2.2, 1060S 0", duoi: "145S -1.2, 330L -1.2, 405O 3.4, 480L 3.4, 550O 5.1, 645L 5.1, 712L 5.6, 785L 3.6, 905O -2, 1065S 0",
    cup: "145S -8, 260L -8, 335O 12, 405O -8, 485O 12, 555O -8, 650F 12, 712L 12, 785O -8, 940S 0",
  }, { doc: "145S -2.8, 175L -2.8, 260O 2.3, 330L 2.3, 405O 4.8, 480L 4.8, 550O 6.95, 642L 6.95, 675O 7.8, 712F 6.95, 785L 2.1, 880O -.6, 1040S 0", r: "145S 12, 175L 12, 260O -15, 330L -15, 405O 15, 480L 15, 550O 0, 642L 0, 675O -11, 720S 0, 790O 13, 910S -4, 1040S 0" }),
  ve: goc.ve,
};
