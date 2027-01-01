import { spec } from "./_td.mjs";
import goc, { xoay } from "../ky/lasso-sparkle.mjs";
const DUR = 1100;
export default {
  y: "Các đốm vụt tắt, sợi dây thụp xuống lấy đà rồi tung bổng lên, vòng thòng lọng vừa bay vừa xoay tít trọn một vòng và ngả hẳn sang phải, siết phập giữa không trung, các đốm loé bùng toả ra, rồi dây rơi xuống nhún một cái",
  spec: spec(DUR, xoay(DUR, {
    goc: "60L 0, 180S -35, 205L -35, 550S 360", siet: "60L 1, 180S .88, 215L .88, 370S 1.08, 530L 1.08, 600F .82, 625L .82, 745G 1.04, 960G 1",
    nga: "180S -12, 215L -12, 470S 13, 660L 13, 850G -3, 990G 0", duoi: "180S -6, 215L -6, 480S 19, 590S 17, 660L 17, 860G -1, 990G 0",
    tx: "180S -.6, 215L -.6, 470S .8, 660L .8, 850G 0", ty: "180S 1.6, 215L 1.6, 430O -2.4, 660L -2.4, 810F .9, 960G 0",
    loe: { lon: [600, 1.25], nho: [640, 1.1], cham: [650, 1.2] }, xa: 1.1,
  }), { tron: true }),
  ve: goc.ve,
};
