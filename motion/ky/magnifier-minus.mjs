import { spec, net, mang, khoet } from "./_dung.mjs";
const CAN = "m21 21-5.4813-5.4813", KINH = "M10.3333 17.6667a7.3333 7.3333 0 1 0 0-14.6667 7.3333 7.3333 0 0 0 0 14.6667", MAT = "M2 10.3333C2 5.7311 5.7311 2 10.3333 2 14.9356 2 18.6667 5.7311 18.6667 10.3333 18.6667 14.9356 14.9356 18.6667 10.3333 18.6667 5.7311 18.6667 2 14.9356 2 10.3333Z";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm, độ dày và đầu tròn không đổi.
const TRU = "M13.6667 10.3333H7", tru = (c) => net("tru", TRU, c);
const LO = `<path data-part="tru" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${TRU}"/>`;
export default {
  y: "Kính nhích tới, dấu trừ co về giữa, rồi dấu trừ kéo dài bật ra và cả kính lùi hẳn ra xa thành nhỏ lại, dừng một nhịp rồi về chỗ",
  spec: spec(880, {
    root: { o: "22 22", s: "150S 1.035, 165L 1.035, 430S .8, 480L .8, 730S 1.01, 840G 1", tx: "150S -.2667, 165L -.2667, 430S 1.4667, 480L 1.4667, 730S -.0667, 840G 0", ty: "150S -.2667, 165L -.2667, 430S 1.4667, 480L 1.4667, 730S -.0667, 840G 0" },
    tru: { o: "10.3333 10.3333", d: "150S .5, 165L .5, 410S 0", tx: "150S -1.6667, 165L -1.6667, 410S 0" },
  }),
  ve: {
    outline: net("can", CAN) + net("kinh", KINH) + tru(2),
    "outline-duo": mang("kinh", KINH, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", KINH) + tru(1),
    fill: mang("can", "M14.8107 14.8107a1 1 0 0 1 1.4133 0l5.4827 5.4827a1 1 0 1 1-1.4133 1.4133l-5.4827-5.4813a1 1 0 0 1 0-1.4133", 2) + khoet(LO, mang("kinh", MAT)),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("can", "m15.476 16.8907 4.8173 4.816a1 1 0 0 0 1.4133-1.4133l-4.816-4.8173q-.6227.792-1.4133 1.4147") + tru(1),
  },
};
