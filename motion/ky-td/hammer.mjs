import { vung, lao, VE } from "../ky/hammer.mjs";
export default {
  y: "Thợ mộc đóng đinh: gõ mồi một cái nhẹ cho đinh đứng, rồi vung búa ngả hẳn ra sau bên phải, dồn sức quật một cú trời giáng sang trái, mặt búa dừng chết, cán rung, búa nẩy dậy về chỗ",
  spec: vung(1000, {
    r: `6S 9, 7L 9, 11F -9, 13L -9, 26S 36, 28L 36, ${lao(28, 37, 36, -27, 2.3)}, 40L -27, 46O -14, 50S -16, 59S 0`,
    tx: `6S 0, 11F .4, 13L .4, 26S -1.9, 28L -1.9, ${lao(28, 37, -1.9, 2, 2.3)}, 40L 2, 46O .8, 59S 0`,
    ty: "11L 0, 13L 0, 26S -.6, 28L -.6, 37S .6, 40L .6, 47S -.2, 59S 0",
    lac: "7L 0, 11F -1, 15S 0, 26S 1, 28L 1, 34S 2, 37S -2, 41L -2, 45S 1.5, 49S -1, 56S 0",
  }),
  ve: VE,
};
