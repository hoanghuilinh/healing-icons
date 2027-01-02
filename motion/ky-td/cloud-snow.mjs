import { spec } from "./_td.mjs";
import goc from "../ky/cloud-snow.mjs";
const DUR = 1080;
export default {
  y: "Mây buông bông tuyết rồi lững lờ trôi lên bên trái, bông tuyết vừa xoay vừa chao sang phải rồi sang trái ngoài đáy khung như chiếc lá, rồi mây trôi về đón nó lên",
  spec: spec(DUR, {
    // Bông tuyết sáu cánh: xoay đúng 180 độ thì trùng hình cũ. Chỉ chao ngang khi đã xuống dưới chân mây.
    bong: { o: "11.6667 19", deu: 60, ty: "160S -1.2, 180L -1.2, 470S 3.9, 590S 3.1, 710S 3.9, 1000S 0", tx: "285L 0, 505S 3.2, 710S -2.8, 1000S 0", r: "160S -20, 180L -20, 480S 100, 710S 160, 860S 184, 1000S 180" },
    may: { o: "12 19.7333", tx: "235L 0, 560S -3.3, 680S -3.1, 980S 0", ty: "160S .3, 180L .3, 500S -2.6, 700S -2.3, 980S 0", sy: "160S .95, 180L .95, 420S 1.03, 700S 1", r: "210L 0, 480S -5, 760S 2, 980S 0" },
    go: { o: "12 10.6667", up: "may", d: "160S -.3, 230L -.3, 420S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
