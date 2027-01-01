import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-trend-up.mjs";
import { gapKhuc } from "../ky/arrow-trend-down.mjs";
const DUR = 1100;
export default {
  y: "Đường xu hướng co dồn lại như lò xo ở góc dưới, mũi vọt ra ngoài khung kéo cả đường căng gần thẳng như sợi dây còn hằn nếp, rồi đuôi chùng lại, hai khớp bật gấp nếp trở lại, rung một nhịp và đứng yên",
  spec: spec(DUR, gapKhuc(DUR, HINH, {
    x0: "180S -.4, 330L -.4, 410O 1.4, 520L 1.4, 680S -.3, 860S 0", y0: "180S 1.6, 330L 1.6, 410O .4, 520L .4, 700S 0",
    x1: "180S -1, 210L -1, 380S 1.6, 485L 1.6, 640S -.2, 840S 0", y1: "180S 1, 210L 1, 390S .6, 485L .6, 645S -2.2, 790S .9, 950S -.2, 1050S 0",
    x2: "180S -2.2, 210L -2.2, 380S 2.2, 485L 2.2, 650S -.2, 860S 0", y2: "180S .6, 210L .6, 390S -5.1, 485L -5.1, 655S 2.4, 800S -1, 960S .2, 1060S 0",
    x3: "180S -4, 200L -4, 360F 4, 520L 4, 700S -.5, 900S 0", y3: "180S 4.2, 200L 4.2, 360F -4.6, 520L -4.6, 700S .8, 900S 0",
    cup: "200L 0, 350F 9, 430O -3, 600S 0",
  }), { tron: true }),
  ve: goc.ve,
};
