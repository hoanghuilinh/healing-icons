import { lopTen } from "./layer-back.mjs";
import { noi } from "./follow-obj-up.mjs";
export const H = { a: 11.4993, b: 15.8333, ten: { chop: [12, 1], canh: [[9, 4], [15, 4]], duoi: [12, 11] } };
const K = lopTen(900, H, {
  a: { ty: "140S .4, 190L .4, 335S 6.45, 440L 6.45, 515S 5.2, 565O 6.1, 740S 4.334", tx: "195L 0, 335S 1.95, 430L 1.95, 530S 0", sy: "205L 1, 335S .92, 430L .92, 525S 1" },
  b: { ty: "140S 1, 170L 1, 335S -9.98, 425L -9.98, 515F -3.9, 565O -3.1, 740S -4.334", tx: "195L 0, 335S -1.95, 425L -1.95, 515F 0", r: "205L 0, 335S 10, 425L 10, 515F 0", sy: "205L 1, 335S .92, 425L .92, 515F 1" },
  ten: { mui: "140S -1.6, 170L -1.6, 320S -.1, 430L -.1, 515F -.6, 565O -1.2, 740S 0", duoi: "140S -1.5, 170L -1.5, 325S 4.7, 425L 4.7, 515F -.5, 565O -1.2, 740S 0", cup: "170L 0, 270S 10, 430L 10, 560S 0" },
  nga: { r: "205L 0, 335S 10, 425L 10, 515F 0", tx: "195L 0, 335S -1.95, 425L -1.95, 515F 0" }, me: "12 5.85",
  doi: 385, chuyen: 1, toi: [350, 450, 520],
});
export default {
  y: "Lớp dưới nhún xuống rồi phóng theo mũi tên vọt lên sau lưng lớp trên, chao nghiêng trên cao, rồi đập phẳng xuống nằm trên cùng, lớp kia bị dồn xuống dưới và cả chồng lún một cái",
  spec: K.spec, ve: noi(K.ve, H.ten),
};
