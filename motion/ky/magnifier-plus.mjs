import { spec, net, mang, khoet } from "./_dung.mjs";
const CAN = "m15.75 15.75-4.111-4.111", KINH = "M7.75 13.25a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11", MAT = "M1.5 7.75a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0";
const CONG = "M7.75 5.25v5M10.25 7.75h-5";
// Bản tô: dấu cộng là lỗ khoét trên mặt kính đặc.
const LO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Kính lùi về góc lấy đà rồi áp sát vào, mặt kính phóng lớn, dấu cộng trong kính vặn ngược rồi xoay bật một phần tư vòng",
  spec: spec(840, {
    // Gốc ở đầu cán (tay cầm): kính lùi về phía tay rồi vươn ra xa tay.
    root: { o: "16.5 16.5", s: "140O .93, 170G .93, 390G 1", tx: "140O .6, 170G .6, 390G .02, 470G .02, 650G .12, 770G 0", ty: "140O .6, 170G .6, 390G .02, 470G .02, 650G .12, 770G 0" },
    kinh: { o: "11.64 11.64", s: "140O .97, 170G .97, 390G 1.13, 470G 1.125, 650G .98, 770G 1" },
    cong: { o: "7.75 7.75", up: "kinh", deu: 90, r: "140O -24, 170G -24, 450G 97, 630G 88, 760G 90", s: "140O .9, 170G .9, 450G 1.06, 630G .98, 760G 1" },
  }),
  ve: {
    outline: net("can", CAN) + net("kinh", KINH) + net("cong", CONG, 2),
    "outline-duo": mang("kinh", KINH, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", KINH) + net("cong", CONG),
    fill: mang("can", "M11.108 11.108a.75.75 0 0 1 1.06 0l4.112 4.112a.75.75 0 1 1-1.06 1.06l-4.112-4.111a.75.75 0 0 1 0-1.06", 2) + khoet(LO, mang("kinh", MAT)),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("can", "m11.607 12.668 3.613 3.612a.75.75 0 0 0 1.06-1.06l-3.612-3.613q-.467.594-1.06 1.061") + net("cong", CONG),
  },
};
