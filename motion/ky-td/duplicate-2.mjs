import { xien, veXien } from "../ky/duplicate.mjs";
export default {
  y: "Giật khăn bàn hụt tay: tờ sau bị giật văng gần hết ra ngoài góc dưới phải, tờ trước hẫng rồi rơi cắm một góc xuống sàn đứng chông chênh, tờ sau quật vòng xuống gầm hất nó bay vọt lên trời, rồi đỡ nó nằm ngay lại",
  spec: xien(1000, true, [3, 9, 41, 51], {
    truoc: { o: "10 10", ty: "6S .4, 7L .4, 12O -1.6, 15L -1.6, 21F 4.6, 29L 4.6, 36O -4.9, 38L -4.9, 46F .5, 53S 0", tx: "6S -.3, 11S .9, 16S 0, 21S -.3, 29L -.3, 36S .3, 46S 0", r: "6S 2, 7L 2, 15S -12, 21F 20, 25S 11, 29S 18, 38S -11, 46F 2, 53S 0" },
    sau: { tx: "6S -.3, 7L -.3, 13F 4, 21L 4, 28S .5, 33S 0, 39L .2, 47S .2, 54S 0", ty: "6S -.7, 7L -.7, 13F 3.3, 21L 3.3, 26S 4.2, 28L 4.2, 34F -.8, 39L -.5, 47S .3, 54S 0", r: "6S 2, 7L 2, 10S 3, 17S -13, 21L -11, 29S 12, 35S -3, 45S 2, 54S 0" },
  }),
  ve: veXien(true),
};
