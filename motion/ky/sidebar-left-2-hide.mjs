import { mocTuong, gon } from "./layout-move-to-bottom.mjs";
// Toạ độ chung của sidebar-left-2-hide: truyền cho `mocTuong`.
export const H = { ten: { chop: [9.6667, 12], canh: [[12.6667, 9], [12.6667, 15]], duoi: [17.6667, 12] }, tuong: [6.3333, 12], nua: 4.3333 };
export default {
  y: "Húc cửa ba phát: mũi tên lùi lấy đà rồi húc vạch sang trái, lùi ra húc tiếp, mỗi phát vạch lún thêm một nấc, phát thứ ba mạnh nhất ép vạch dính liền vào mép hộp, đứng một nhịp rồi vạch bật ra đẩy mũi tên về",
  ...gon(mocTuong(960, H, {
    ten: {
      mui: "125S -1.1, 145L -1.1, 200F .7, 240O 1.65, 262L 1.65, 325S .1, 370F 1.6, 410O 2.35, 432L 2.35, 500S .8, 550F 2.4, 595O 3.75, 680L 3.75, 790G -.45, 900S 0",
      duoi: "125S -.8, 150L -.8, 210F .6, 250O 1.15, 265L 1.15, 335S .2, 380F 1.5, 420O 2, 435L 2, 510S .9, 560F 2.4, 605O 3.2, 680L 3.2, 800G -.35, 900S 0",
      cup: "150L 0, 200F 4, 245O -6, 325S 0, 370F 4, 415O -7, 500S 0, 550F 5, 600O -10, 680L -10, 790S 0",
    },
    vach: { tx: "200L 0, 240O -1, 370L -1, 410O -1.7, 550L -1.7, 595O -3.05, 680L -3.05, 775G .5, 860S -.12, 920S 0" },
    root: { tx: "202L 0, 248O -.35, 325S -.1, 372L -.1, 418O -.65, 500S -.3, 552L -.3, 605O -1, 680L -1, 800S .25, 910S 0" },
  })),
};
