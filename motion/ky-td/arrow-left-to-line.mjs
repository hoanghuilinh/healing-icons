import { spec } from "./_td.mjs";
import { HINH, TEN } from "../ky/arrow-left-to-line.mjs";
import { tenManh, vachVong, veManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên lùi hẳn ra khỏi khung, trượt vèo tới rồi phanh gấp: mũi khựng sát vạch, hai cánh bẹt ra hãm, đuôi còn trớn vừa dồn ngắn vừa chổng lên như xe chúi đầu, làn gió xô vạch oằn nhẹ, rồi đuôi rơi phịch xuống nẩy một cái và giãn về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "190S -1.9, 225L -1.9, 360F .4, 400O 1.2, 560L 1.2, 740S -.5, 900S 0", duoi: "190S -5.2, 245L -5.2, 385F 3.6, 455O 7.4, 540S 5.4, 600S 6, 780S -.7, 930S 0", cup: "190S 8, 260L 8, 370O -15, 560L -15, 740S 0",
      nghieng: "345L 0, 465O -19, 500L -19, 600F 5, 690O -2.5, 780F 0",
    }),
    ...vachVong(DUR, HINH.vach, { vong: "385L 0, 465O .8, 490L .8, 620S 0, 700S -.3, 790S 0" }),
  }, { tron: true }),
  ve: veManh(HINH, TEN),
};
