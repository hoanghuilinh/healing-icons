import { batNhun } from "../ky/divider-y.mjs";
export default {
  y: "Bạt nhún lệch: khối trên nhảy cao rồi rơi chúi góc phải xuống, bạt trũng lệch hẳn một bên và ấn nghiêng khối dưới, rồi bạt quăng khối trên vọt lên nghiêng ngược sang bên kia, khối xoay lại đáp phẳng, nhún một cái",
  ...batNhun(1000, {
    tren: { ty: "8S -2.3, 9L -2.3, 15F 1, 21O 3.35, 23L 3.35, 33S -3.5, 35L -3.5, 41F .6, 46S 1, 55S 0", r: "8S -7, 9L -7, 15F 6, 21O 10, 23L 10, 33S -14, 35L -14, 41S 0" },
    l: "14L 0, 21O 1.9, 23L 1.9, 30S -1, 37L -1, 42S .3, 46O 1, 55S 0", p: "13L 0, 21O 3.6, 23L 3.6, 30S -2, 38L -2, 43S .3, 46O 1, 55S 0",
    duoi: { ty: "12L 0, 19S 2.6, 24L 2.6, 31S -.7, 42L 0, 47O .7, 56S 0", r: "12L 0, 19S 6, 24L 6, 33S -3, 46S 0" },
  }),
};
