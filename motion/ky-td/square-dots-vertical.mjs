import { oMem } from "../ky/square-dots.mjs";
import { HANG } from "../ky/square-dots-vertical.mjs";
const R = oMem(1100, HANG, {
  c: { tx: "5S -.7, 7L -.7, 15S 9.2, 17L 9.2, 26S -.3, 28S .2, 30L .2, 37S -9.2, 38L -9.2, 49S .6, 57S 0", ty: "5S .25, 7L .25, 16S -4.6, 25S -9.4, 30S -9.3, 38S -4.6, 48S .4, 56S 0", sx: "5S 1.15, 7L 1.15, 12S 1.1, 18S .9, 27S 1.1, 31S .9, 36S 1.1, 48S 1", sy: "5S .88, 7L .88, 12S .95, 18S 1.15, 27S .95, 31S 1.1, 38S 1.1, 48S 1" },
  b: { ty: "9L 0, 18F 4.95, 25S 4.5, 35L 4.6, 44S -.4, 52S 0", tx: "25L 0, 29S .5, 33S -.6, 42S 0", sy: "17L 1, 20S .82, 27S 1", sx: "17L 1, 20S 1.18, 27S 1" },
  a: { ty: "11L 0, 20F 5, 27S 4.5, 32L 4.6, 41S -.5, 50S 0", tx: "25L 0, 28S .9, 32S -1.1, 41S 0", sy: "19L 1, 22S .82, 29S 1", sx: "19L 1, 22S 1.18, 29S 1" },
}, {
  vach: { phai: "8L 0, 15S 5.8, 17L 5.8, 24S -.5, 30S 0", trai: "31L 0, 38S 5.8, 40L 5.8, 47S -.5, 54S 0", lech: "8L 1.6, 23L -1.6, 30L -1.6, 46L 1.6, 66L 1.6" },
  root: { r: "5S -4, 7L -4, 16S 9, 18L 9, 28S -4, 31S 3, 39S -9, 41L -9, 50S 3, 59S 0" },
}, 0.8, 0.3);
export default {
  y: "Chen hàng bị tống ra: đứa cuối vụt ra phía phải đẩy vách phồng khỏi khung, chen vào đầu hàng, hai đứa kia bị dồn xuống liền hích lại một cú, nó văng sang trái làm vách bên kia phồng ra, lăn dọc vách rơi về đúng cuối hàng",
  spec: R.spec, ve: R.ve,
};
