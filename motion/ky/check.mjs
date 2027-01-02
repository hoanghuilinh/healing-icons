import { spec, net } from "./_dung.mjs";
// Tách ở khuỷu: nét ngắn đi theo cả dấu, nét dài là đuôi vung. Hai nét cùng đầu tròn, cùng màu nên khuỷu luôn liền.
const NGAN = "M3.6667 12.3333L9 19", DAI = "M9 19L20.3333 5", dau = net("ngan", NGAN) + net("dai", DAI);
export default {
  y: "Dấu tích rút đuôi về gần khuỷu và nhấc lên như ngòi bút, ấn xuống rồi quất đuôi vọt lên, vung quá một chút và bật nhẹ quanh khuỷu",
  spec: spec(760, {
    root: { o: "9 19", tx: "140O -1.2, 225F .4, 380O .2667, 560G 0", ty: "140O -2.4, 225F 1.6, 380O -.2667, 560G 0", r: "140O -8, 225F 3, 380O 6, 560G -1.5, 700G 0", s: "225L 1, 370O 1.12, 560G .985, 700G 1" },
    dai: { o: "9 19", d: "140O .17, 215L .2, 370O 0", r: "140O 6, 215L 10, 370O -9, 560G 1.5, 700G 0" },
  }),
  ve: { outline: dau, "outline-duo": dau, fill: dau, "fill-duo": dau },
};
