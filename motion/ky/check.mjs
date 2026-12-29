import { spec, net } from "./_dung.mjs";
// Tách ở khuỷu: nét ngắn đi theo cả dấu, nét dài là đuôi vung. Hai nét cùng đầu tròn, cùng màu nên khuỷu luôn liền.
const NGAN = "M2.75 9.25L6.75 14.25", DAI = "M6.75 14.25L15.25 3.75", dau = net("ngan", NGAN) + net("dai", DAI);
export default {
  y: "Dấu tích rút đuôi về gần khuỷu và nhấc lên như ngòi bút, ấn xuống rồi quất đuôi vọt lên, vung quá một chút và bật nhẹ quanh khuỷu",
  spec: spec(760, {
    root: { o: "6.75 14.25", tx: "140O -.9, 225F .3, 380O .2, 560G 0", ty: "140O -2.4, 225F 1.2, 380O -.2, 560G 0", r: "140O -8, 225F 3, 380O 6, 560G -1.5, 700G 0", s: "225L 1, 370O 1.12, 560G .985, 700G 1" },
    dai: { o: "6.75 14.25", d: "140O .58, 215L .58, 370O 0", r: "140O 6, 215L 16, 370O -9, 560G 1.5, 700G 0" },
  }),
  ve: { outline: dau, "outline-duo": dau, fill: dau, "fill-duo": dau },
};
