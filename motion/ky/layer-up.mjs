import { lopTen } from "./layer-back.mjs";
import { noi } from "./follow-obj-up.mjs";
export const H = { a: 13.8326, ten: { chop: [12, 2.3333], canh: [[8.6667, 5.6667], [15.3333, 5.6667]], duoi: [12, 13.3333] } };
const K = lopTen(920, H, {
  a: { ty: "140S 1.9, 170L 1.9, 300S -.6, 440S -3.1, 510S -3.5, 560L -3.5, 740S .4, 860S 0", r: "150L 0, 285S -13, 425S 9, 530S 0", tx: "150L 0, 285S -.3, 425S .3, 530S 0" },
  ten: { mui: "140S -1.7, 170L -1.7, 270S 1.1, 560L 1.1, 740S -.3, 860S 0", duoi: "140S -2, 170L -2, 300S .6, 440S 3.1, 560L 3.5, 740S -.4, 860S 0" },
  nga: { r: "150L 0, 285S 4, 425S -4, 560S 0" }, me: "12 2.3333",
});
export default {
  y: "Tấm nhún xuống rồi leo lên một tầng theo mũi tên như người leo thang: bên phải bước lên trước, bên trái vượt lên sau, đặt phẳng trên bậc mới rồi tụt êm về chỗ",
  spec: K.spec, ve: noi(K.ve, H.ten),
};
