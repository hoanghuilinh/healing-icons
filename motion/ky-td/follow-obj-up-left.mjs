import goc, { bo } from "../ky/follow-obj-up-left.mjs";
const DUR = 1160;
export default {
  y: "Ô vuông nghiêng tới trêu mũi tên rồi lạch bạch bước lùi hẳn ra ngoài góc, mũi tên như con sâu đo bò đuổi theo, vươn đầu thật dài rồi co đuôi lên, ba bước thì rướn hết mình chạm được, ô giật nẩy lao về húc mũi tên trượt dài về chỗ",
  spec: bo(DUR, {
    mui: "145S -3, 265L -3, 340O 3, 425L 3, 500O 5.9, 575L 5.9, 665F 9.2, 710L 9.2, 900G -1, 1040G 0", duoi: "145S -1.2, 335L -1.2, 415O 4.3, 495L 4.3, 570O 7.1, 670L 7.1, 715O 8.2, 910G -1, 1050G 0",
    cup: "145S -8, 265L -8, 340O 12, 415O -8, 495O 12, 575O -8, 670F 12, 710L 12, 860G 0",
  }, { doc: "145S -2.8, 180L -2.8, 265O 2.3, 340L 2.3, 420O 4.8, 495L 4.8, 570O 6.9, 665L 6.9, 695O 7.3, 725L 7.3, 900G -.6, 1030G 0", r: "145S 12, 180L 12, 265O -15, 340L -15, 420O 15, 495L 15, 570O -4, 665L -4, 710O -12, 725L -12, 880G 4, 1020G 0" }),
  ve: goc.ve,
};
