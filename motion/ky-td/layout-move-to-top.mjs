import { mocTuong, HOP, gon, u } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Cụng trần: mũi tên nhảy thử chạm khẽ trần, thụp xuống rồi vọt phát nữa đội trần lồi cục u, cả hộp phóng bổng lên cao, rơi phịch xuống đất, mũi tên choáng váng lảo đảo một nhịp, hộp chao theo rồi tỉnh",
  ...gon(mocTuong(960, HOP.tren, {
    cham: 0.95,
    ten: {
      mui: "80S -1.3, 95L -1.3, 165O .6, 180L .6, 255S -2, 275L -2, 350F .7, 395O 1.6, 480L 1.6, 625S -1.4, 660O -1.6, 800S -.2, 920S 0", duoi: "80S -.2, 100L -.2, 170O .8, 180L .8, 250S -.7, 278L -.7, 355F 1, 400O 2.1, 470L 2.1, 615S -.8, 690L -.8, 830S 0",
      nghieng: "610L 0, 700O 15, 840S -5, 935S 0", cup: "275L 0, 350F 5, 480L 5, 620S 0",
    },
    vach: { dang: u(HOP.tren), cong: "168L 0, 190O .3, 250S 0, 360L 0, 400O .9, 490L .9, 580S -.5, 675S .25, 775S 0" },
    root: { ty: "255S .9, 280L .9, 362S 0, 510O -6.1, 525L -6.1, 665F 1.3, 700O 1.3, 815S -.6, 930S 0", r: "660L 0, 740O 3, 860S -1.2, 950S 0" },
  })),
};
