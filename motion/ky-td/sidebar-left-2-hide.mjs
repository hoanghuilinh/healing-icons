import { mocTuong, gon } from "../ky/layout-move-to-bottom.mjs";
import { H } from "../ky/sidebar-left-2-hide.mjs";
export default {
  y: "Húc cửa ba phát: mũi tên lùi lấy đà rồi húc vạch sang trái, lùi ra húc tiếp, mỗi phát vạch lún thêm một nấc và cả hộp bị xô đi một bước, phát thứ ba mạnh nhất ép vạch dính liền vào mép hộp, rồi vạch bật ra đẩy mũi tên và hộp về",
  ...gon(mocTuong(1020, H, {
    ten: {
      mui: "130S -1.1, 150L -1.1, 210F .7, 250O 1.65, 275L 1.65, 342S .1, 390F 1.6, 430O 2.35, 455L 2.35, 527S .8, 580F 2.4, 625O 3.75, 725L 3.75, 845G -.45, 960S 0",
      duoi: "130S -.8, 155L -.8, 220F .6, 260O 1.15, 278L 1.15, 352S .2, 400F 1.5, 440O 2, 458L 2, 537S .9, 590F 2.4, 635O 3.2, 725L 3.2, 855G -.35, 960S 0",
      cup: "155L 0, 210F 4, 255O -6, 342S 0, 390F 4, 435O -7, 527S 0, 580F 5, 630O -10, 725L -10, 845S 0",
    },
    vach: { tx: "210L 0, 250O -1, 390L -1, 430O -1.7, 580L -1.7, 625O -3.05, 725L -3.05, 828G .5, 915S -.12, 980S 0" },
    root: { tx: "212L 0, 268O -1.3, 342S -1, 392L -1, 450O -2.6, 527S -2.1, 582L -2.1, 650O -4.4, 725L -4.4, 870G .7, 985S 0", r: "582L 0, 650O -3, 725L -3, 870G .8, 985S 0" },
  })),
};
