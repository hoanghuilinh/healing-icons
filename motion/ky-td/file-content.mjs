import { spec } from "./_td.mjs";
import goc, { dongChay } from "../ky/file-content.mjs";
import { gap } from "../ky/file.mjs";
export default {
  y: "Ba dòng chữ thụt vào lề, tờ giấy khuỵu xuống rồi nhảy từng nấc như giấy trong máy in: mỗi dòng chạy vụt ra đẩy tờ giấy lên cao thêm một bậc, đủ ba dòng thì giấy rơi xuống đứng phịch, góc giấy gập phất trễ",
  spec: spec(1080, {
    than: {
      o: "12 22.6667", ty: "190L 0, 275O -1, 340S -.5, 425O -2.1, 490S -1.6, 590O -3.1, 640L -3.1, 760F 0",
      sy: "150S .915, 190L .915, 260O 1.03, 340S .96, 415O 1.03, 490S .95, 575O 1.05, 640L 1.04, 760F 1, 820O .85, 950G 1.03, 1050G 1", sx: "150S 1.04, 190L 1.04, 260O .99, 340S 1.02, 415O .99, 490S 1.02, 575O .98, 640L .98, 760F 1, 820O 1.07, 950G .99, 1050G 1",
      r: "190L 0, 275O -2, 340S -2, 425O 2.5, 490S 2.5, 590O -3, 640L -3, 760F 0",
    },
    ...gap(1080, "195L 1, 300O 1.18, 365S .85, 450O 1.18, 515S .82, 620O 1.18, 765S .5, 830F .4, 960G 1.1, 1060G 1"),
    d1: dongChay(9, { co: 0.62, rut: 150, chay: 180, lau: 140, to: 1.25 }),
    d2: dongChay(13, { co: 0.65, rut: 160, chay: 330, lau: 160, to: 1.07 }),
    d3: dongChay(17, { co: 0.65, rut: 170, chay: 480, lau: 170, to: 1.07 }),
  }, { tron: true }),
  ve: goc.ve,
};
