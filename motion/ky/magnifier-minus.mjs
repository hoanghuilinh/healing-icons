import { spec, net, mang, khoet } from "./_dung.mjs";
const CAN = "m15.75 15.75-4.111-4.111", KINH = "M7.75 13.25a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11", MAT = "M1.5 7.75a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm, độ dày và đầu tròn không đổi.
const TRU = "M10.25 7.75H5.25", tru = (c) => net("tru", TRU, c);
const LO = `<path data-part="tru" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${TRU}"/>`;
export default {
  y: "Kính nhích tới, dấu trừ co về giữa, rồi dấu trừ kéo dài bật ra và cả kính lùi hẳn ra xa thành nhỏ lại, dừng một nhịp rồi về chỗ",
  spec: spec(880, {
    root: { o: "16.5 16.5", s: "150O 1.035, 190G 1.035, 430O .8, 520G .8, 740G 1.01, 840G 1", tx: "150O -.2, 190G -.2, 430O 1.1, 520G 1.1, 740G -.05, 840G 0", ty: "150O -.2, 190G -.2, 430O 1.1, 520G 1.1, 740G -.05, 840G 0" },
    tru: { o: "7.75 7.75", d: "150O .64, 190G .64, 390O 0", tx: "150O -1.6, 190G -1.6, 390O 0" },
  }),
  ve: {
    outline: net("can", CAN) + net("kinh", KINH) + tru(2),
    "outline-duo": mang("kinh", KINH, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", KINH) + tru(1),
    fill: mang("can", "M11.108 11.108a.75.75 0 0 1 1.06 0l4.112 4.112a.75.75 0 1 1-1.06 1.06l-4.112-4.111a.75.75 0 0 1 0-1.06", 2) + khoet(LO, mang("kinh", MAT)),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("can", "m11.607 12.668 3.613 3.612a.75.75 0 0 0 1.06-1.06l-3.612-3.613q-.467.594-1.06 1.061") + tru(1),
  },
};
