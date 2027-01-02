import { mocTuong, HOP, gon, u } from "./layout-move-to-bottom.mjs";
// Ngang dương là bên phải.
export default {
  y: "Cụng trần: mũi tên nhảy thử một nhịp chỉ chạm khẽ trần, thụp xuống rồi vọt phát nữa đội trần lồi cục u, cả hộp bị nhấc khỏi đất, rơi phịch xuống, mũi tên choáng váng lảo đảo một nhịp rồi tỉnh",
  ...gon(mocTuong(920, HOP.tren, {
    cham: 0.95,
    ten: {
      mui: "80S -1.3, 95L -1.3, 165O .6, 180L .6, 255S -2, 275L -2, 350F .7, 395O 1.6, 440L 1.6, 560F -1.4, 600O -1.6, 750S -.2, 880S 0", duoi: "80S -.2, 100L -.2, 170O .8, 180L .8, 250S -.7, 278L -.7, 355F 1, 400O 2.1, 430L 2.1, 550F -.8, 630L -.8, 780S 0",
      nghieng: "555L 0, 645O 14, 790S -4, 890S 0", cup: "275L 0, 350F 5, 440L 5, 560S 0",
    },
    vach: { dang: u(HOP.tren), cong: "168L 0, 190O .3, 250S 0, 360L 0, 400O .9, 442L .9, 525S -.5, 620S .25, 720S 0" },
    root: { ty: "255S .6, 280L .6, 362S 0, 440O -2.3, 455L -2.3, 565F .8, 610O .9, 770S -.1, 870S 0" },
  })),
};
