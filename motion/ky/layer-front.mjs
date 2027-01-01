import { lopTen } from "./layer-back.mjs";
import { noi } from "./follow-obj-up.mjs";
export const H = { a: 11.4993, b: 15.8333, ten: { chop: [12, 1], canh: [[9, 4], [15, 4]], duoi: [12, 11] } };
const K = lopTen(900, H, {
  a: { ty: "140S .4, 190L .4, 345S 5.5, 445L 5.5, 515F 5.6, 565O 6.2, 740S 4.334" },
  b: { ty: "140S 1, 170L 1, 335S -7.6, 425L -7.6, 515F -3.9, 565O -3.1, 740S -4.334", r: "190L 0, 335S -11, 425L -11, 515F 0" },
  ten: { mui: "140S -1.6, 170L -1.6, 320S -.1, 430L -.1, 515F -.6, 565O -1.2, 740S 0", duoi: "140S -1.5, 170L -1.5, 335S 3.3, 425L 3.3, 515F -.5, 565O -1.2, 740S 0", cup: "170L 0, 270S 12, 430L 12, 560S 0" },
  nga: { r: "190L 0, 335S -11, 425L -11, 515F 0" }, me: "12 8",
  doi: 318, chuyen: 30, toi: [318, 430, 246, 520],
});
export default {
  y: "Lớp dưới nhún xuống rồi phóng theo mũi tên vọt lên sau lưng lớp trên, chao nghiêng trên cao, rồi đập phẳng xuống nằm trên cùng, lớp kia bị dồn xuống dưới và cả chồng lún một cái",
  spec: K.spec, ve: noi(K.ve, H.ten),
};
