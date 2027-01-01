import { spec } from "./_td.mjs";
import goc, { nhayDay } from "../ky/repeat-once.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import { k60, VONG } from "../ky/repeat-2.mjs";
const DUR = 1200, V = +VONG.toFixed(3);
export default {
  y: "Số 1 nhảy dây hai nhịp: nhảy thử nghiêng sang trái, dây mới lia ra một đoạn đã giật về, chạm đất rồi nhảy thật cao nghiêng sang phải cho dây quay trọn một vòng dưới chân, rơi xuống dậm khung lún sâu, khung nẩy lên và cả hai yên",
  spec: spec(DUR, nhayDay(DUR, {
    s: quay(DUR, [[0, 83.333, 0, -1.1, 41, 41], [83.333, 200, -1.1, 4.8, 58, 58], [200, 316.667, 4.8, -0.8, 58, 58], [333.333, 833.333, -0.8, V + 0.5, 83, 100], [850, 1033.333, V + 0.5, V, 66, 66]]),
    vong: { o: "12 12", ty: k60("5S 0, 9O 4.4, 16L 4.4, 20S .4, 22L .4, 26O 4.6, 46L 4.6, 50S 0, 53O 2.6, 61S -.6, 69S 0"), sy: k60("50L 1, 53O .9, 61S 1.03, 69S 1") },
    mot: {
      ty: k60("5S .9, 9O -3.3, 16L -3.3, 20F .6, 22L .6, 26O -4.6, 46L -4.6, 50F .4, 53O 2.5, 61S -.7, 69S 0"), r: k60("5S 0, 10O -12, 15L -12, 20S 0, 22L 0, 28O 14, 44L 14, 50S 0"),
      sy: k60("5S .8, 8O 1.06, 13S 1, 17L 1, 20S .86, 22L .86, 25O 1.04, 31S .88, 46L .88, 50S 1, 53O .82, 60S 1.05, 68S 1"), sx: k60("5S 1.08, 8O .96, 13S 1, 17L 1, 20S 1.06, 22L 1.06, 25O .96, 31S .88, 46L .88, 50S 1, 53O 1.05, 60S .97, 68S 1"),
    },
    cup: k60("5S 0, 9S 22, 47L 22, 54S -6, 63S 0"), chui: 10, em: 42,
  }), { tron: true }),
  ve: goc.ve,
};
