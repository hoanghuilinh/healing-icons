import { bongRoi, VE } from "../ky/sort-down.mjs";
export default {
  y: "Quả bóng nẩy qua nẩy lại: tam giác được tung chếch lên cao quá khung, rơi xuống góc trái bẹp dúm, bật vòng cung sang góc phải nện cái nữa, rồi nẩy một vòng thấp về giữa và đậu yên",
  spec: bongRoi(1100, {
    ty: "4S 1.2, 15O -15.5, 17L -15.5, 26F 0, 29L .5, 37O -9, 38L -9, 46F 0, 48L .4, 53O -3, 58F .6, 63S 0",
    tx: "4S .6, 17S -3.6, 26L -6, 29L -6, 46L 6, 48L 6, 58L 0",
    r: "4S 4, 15S -9, 26S 6, 28L 6, 37S -2, 45S -9, 47L -9, 57S 0",
    bep: { sau: "4S 1.1, 10S -1.6, 16S 0, 23S -1, 25L -1, 29S 1.05, 33S -1, 37S 0, 43S -.8, 45L -.8, 48S .9, 52S -.7, 54S 0", mui: "25L 0, 29S .4, 32S 0, 45L 0, 48S .3, 52S 0", xoe: "4S .5, 10S -.4, 16S 0, 23S -.3, 25L -.3, 29S 1.2, 32S -.4, 37S 0, 45L -.2, 48S 1.1, 52S 0" }, quang: [0.06, 54.5],
  }),
  ve: VE,
};
