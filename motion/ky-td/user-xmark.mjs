import { spec } from "./_td.mjs";
import { den } from "../ky/_dung.mjs";
import goc from "../ky/user-xmark.mjs";
import { thieu, moc, dua, hinh, roi } from "./_vien.mjs";
const DUR = 1000, HAI = thieu([13.2436, 13.1136], [12.0344, 21.6644]);
const mot = { o: "18.6667 18.6667", tx: "140O 1.1, 180L 1.1, 280F -3.7, 325O -4, 390G -2.6, 505F .2, 550L .2, 680G 0", ty: "140O -1.1, 180L -1.1, 280F -1.3, 325O -1.6, 390G -3.4, 505F 2.5, 550O 2.7, 680G 0" };
const hai = { o: "18.6667 18.6667", tx: `200L 0, 280G -2.6, 380G -3.7, 400L -3.7, ${roi(400, 510, -3.7, 1.3)}, 550O 1.5, 680G 0`, ty: `200L 0, 280G -1.6, 325G -3, 380G -4.7, 400L -4.7, ${roi(400, 510, -4.7, 3.6)}, 550O 4, 680G 0` };
const nguoi = { o: "12 22.6667", r: "175L 0, 335G -18, 400L -18, 540G 3, 615L 3, 755G 4, 920G 0", tx: "140O .5, 175L .5, 335G -3.4, 400L -3.4, 540G -1.2, 615L -1.2, 775G 0", ty: "400L 0, 540G 2.8, 595L 2.8, 745G 0" };
const vai = { o: "12 22.6667", up: "nguoi", sy: "385L 1, 540G .8, 595L .8, 745G 1.06, 910G 1", sx: "385L 1, 540G 1.04, 595L 1.04, 745G .98, 910G 1" };
const A = dua(DUR, mot), B = dua(DUR, hai);
export default {
  y: "Nhát chém đầu quét qua, người ngả rạp sang trái né ra ngoài khung, nhát sau thụp hẳn xuống tránh, rồi ngó đầu lên và đứng thẳng lại",
  spec: spec(DUR, {
    mot, hai, nguoi, vai,
    dau: { o: "12 6", up: "nguoi", tx: "175L 0, 350G -2.2, 400L -2.2, 540G 0", ty: "175L 0, 350G .5, 400L .5, 545G 2.3, 595L 2.3, 760G -1.5, 920G 0" },
    ...moc(DUR, HAI, vai, nguoi, (t) => [[A(t, [21.3333, 16]), A(t, [16, 21.3333])], [B(t, [16, 16]), B(t, [21.3333, 21.3333])]]),
  }, { tron: true }),
  // Bản tô: phần thân lọt ra sau và dưới dấu chéo cũng khoét luôn, không để sót mẩu vụn.
  ve: hinh(goc.ve, HAI, (s) => s.replace(/(<mask[^>]*>.*?)(<\/mask>)/, `$1${den("mot", "M16 21.3333L13.35 22.75L18 30V34H34V4L21.3333 16L18.6667 18.6667Z")}${den("hai", "M16 13H30V18H18Z")}$2`)),
};
