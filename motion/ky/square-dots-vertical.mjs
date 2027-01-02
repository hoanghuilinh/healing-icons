import { oMem } from "./square-dots.mjs";
/** Ba đứa xếp hàng từ trên xuống. Hết lượt ba chấm đổi chỗ cho nhau (cùng màu, cùng cỡ) nên hình về như cũ. */
export const HANG = [["a", 12, 7.3333], ["b", 12, 12], ["c", 12, 16.6667]];
const R = oMem(950, HANG, {
  c: { tx: "5S -.8, 7L -.8, 14S 4.9, 23S 4.9, 31S -.5, 38S .1, 44S 0", ty: "5S .25, 7L .25, 13S -.4, 24S -9.4, 27S -9.5, 32S -9.3333", sx: "5S 1.15, 7L 1.15, 12S 1, 18S .84, 25S 1, 31S 1.15, 38S 1", sy: "5S .88, 7L .88, 12S 1, 18S 1.2, 25S 1, 31S .9, 38S 1" },
  b: { ty: "15L 0, 24F 4.95, 31S 4.5, 38S 4.6667", tx: "12L 0, 18S -.9, 27S 0", sy: "22L 1, 25S .82, 33S 1", sx: "22L 1, 25S 1.18, 33S 1" },
  a: { ty: "18L 0, 27F 5, 35S 4.5, 42S 4.6667", tx: "16L 0, 22S -.9, 31S .2, 38S 0", sy: "26L 1, 29S .82, 37S 1", sx: "26L 1, 29S 1.18, 37S 1" },
}, {
  vach: { phai: "9L 0, 15S 2, 20L 2, 28S -.3, 35S 0", lech: "9L 2.2, 13L 2.2, 24S -2.2, 57L -2.2" },
  root: { r: "5S -3, 7L -3, 15S 7, 21L 7, 31S -6, 40S 2, 48S 0" },
});
export default {
  y: "Chen hàng: đứa đứng cuối thụp xuống, lách ra phía phải chạy vụt dọc vách lên đầu hàng làm vách phồng theo, hai đứa kia né người rồi bị dồn xuống một bậc, kẻ chen hàng thúc vào đứng đầu làm cái ô ngả nghiêng",
  spec: R.spec, ve: R.ve,
};
