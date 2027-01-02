import { spec, net, mang, khoet } from "./_dung.mjs";
const CAN = "m21 21-5.4813-5.4813", KINH = "M10.3333 17.6667a7.3333 7.3333 0 1 0 0-14.6667 7.3333 7.3333 0 0 0 0 14.6667", MAT = "M2 10.3333C2 5.7311 5.7311 2 10.3333 2 14.9356 2 18.6667 5.7311 18.6667 10.3333 18.6667 14.9356 14.9356 18.6667 10.3333 18.6667 5.7311 18.6667 2 14.9356 2 10.3333Z";
const CONG = "M10.3333 7v6.6667M13.6667 10.3333h-6.6667";
// Bản tô: dấu cộng là lỗ khoét trên mặt kính đặc.
const LO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Kính lùi về góc lấy đà rồi áp sát vào, mặt kính phóng lớn, dấu cộng trong kính vặn ngược rồi xoay bật một phần tư vòng",
  spec: spec(840, {
    // Gốc ở đầu cán (tay cầm): kính lùi về phía tay rồi vươn ra xa tay.
    root: { o: "22 22", s: "140S .98, 170G .98, 390G 1", tx: "140S .2, 170G .2, 390G .0267, 470G .0267, 650G .16, 770G 0", ty: "140S .2, 170G .2, 390G .0267, 470G .0267, 650G .16, 770G 0" },
    kinh: { o: "15.52 15.52", s: "140O .985, 170G .985, 390G 1.13, 470G 1.125, 650G .98, 770G 1" },
    cong: { o: "10.3333 10.3333", up: "kinh", deu: 90, r: "140O -18, 170G -18, 450G 97, 630G 88, 760G 90", s: "140O .9, 170G .9, 450G 1.06, 630G .98, 760G 1" },
  }),
  ve: {
    outline: net("can", CAN) + net("kinh", KINH) + net("cong", CONG, 2),
    "outline-duo": mang("kinh", KINH, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", KINH) + net("cong", CONG),
    fill: mang("can", "M14.8107 14.8107a1 1 0 0 1 1.4133 0l5.4827 5.4827a1 1 0 1 1-1.4133 1.4133l-5.4827-5.4813a1 1 0 0 1 0-1.4133", 2) + khoet(LO, mang("kinh", MAT)),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("can", "m15.476 16.8907 4.8173 4.816a1 1 0 0 0 1.4133-1.4133l-4.816-4.8173q-.6227.792-1.4133 1.4147") + net("cong", CONG),
  },
};
