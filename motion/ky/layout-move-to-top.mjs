import { mocTuong, HOP, gon, u } from "./layout-move-to-bottom.mjs";
// Ngang dương là bên phải.
export default {
  y: "Cụng trần: mũi tên nhảy thử một nhịp chỉ chạm khẽ trần, thụp sâu hơn rồi vọt phát nữa đội đầu lồi trần thành cục u, cả hộp bị nhấc khỏi đất, rơi phịch xuống choáng váng, đầu lảo đảo bên này bên kia rồi mới tỉnh",
  ...gon(mocTuong(960, HOP.tren, {
    cham: 0.95,
    ten: {
      mui: "90S -1.5, 110L -1.5, 190O 1, 205L 1, 300S -2.2, 325L -2.2, 400F 1.1, 440O 2.5, 480L 2.5, 590F -1.7, 625O -2, 740S -.5, 900S 0", duoi: "90S -.3, 115L -.3, 195O 1.2, 205L 1.2, 290F -.9, 330L -.9, 410F 2, 445O 2.9, 480L 2.9, 585F -.9, 650L -.9, 800S 0",
      nghieng: "585L 0, 660O 16, 770S -12, 865S 5, 935S 0", cup: "110L 0, 185O 4, 300S -4, 330L -4, 395F 8, 440O -13, 485L -13, 560S 0, 625O -6, 780S 0",
    },
    vach: { dang: u(HOP.tren), cong: "186L 0, 212O .4, 290S 0, 399L 0, 440O 1.4, 482L 1.4, 560S -1, 650S .55, 740S -.25, 820S 0" },
    root: { ty: "300S .7, 330L .7, 400F 0, 470O -2.3, 490L -2.3, 590F .9, 640O 1.1, 800S -.15, 900S 0" },
  })),
};
