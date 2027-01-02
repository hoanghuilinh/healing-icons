import { mocTuong, HOP, gon, u } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Cụng trần: mũi tên nhảy thử chạm khẽ trần, thụp sâu rồi vọt phát nữa đội lồi trần thành cục u, cả hộp phóng bổng lên cao, rơi phịch xuống đất nẩy một cái, mũi tên choáng váng lảo đảo, hộp chao theo rồi mới tỉnh",
  ...gon(mocTuong(1000, HOP.tren, {
    cham: 0.95,
    ten: {
      mui: "90S -1.5, 110L -1.5, 190O 1, 205L 1, 300S -2.2, 325L -2.2, 400F 1.1, 440O 2.5, 515L 2.5, 625F -1.7, 660O -2, 780S -.5, 940S 0", duoi: "90S -.3, 115L -.3, 195O 1.2, 205L 1.2, 290F -.9, 330L -.9, 410F 2, 445O 2.9, 515L 2.9, 620F -.9, 685L -.9, 840S 0",
      nghieng: "620L 0, 700O 18, 815S -14, 910S 6, 975S 0", cup: "110L 0, 185O 4, 300S -4, 330L -4, 395F 8, 440O -13, 520L -13, 600S 0, 660O -6, 820S 0",
    },
    vach: { dang: u(HOP.tren), cong: "186L 0, 212O .4, 290S 0, 399L 0, 440O 1.4, 515L 1.4, 595S -1, 685S .55, 775S -.25, 860S 0" },
    root: { ty: "300S 1.3, 330L 1.3, 400F 0, 500O -6.1, 525L -6.1, 635F 1.5, 680O 1.5, 790S -.7, 920S 0", r: "630L 0, 715O 3, 825S -2.2, 915S .8, 980S 0" },
  })),
};
