import { mocTuong, HOP, gon, van } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Nhảy cầu: mũi tên bật lên lách ra phía đầu ván, giậm mạnh xuống làm đầu phải ván chúi, cả hộp rơi trũng sâu và chúi góc phải theo, rồi ván nẩy nhẹ đưa mũi tên và hộp nhấc lên, hạ về nhún một cái",
  ...gon(mocTuong(960, HOP.duoi, {
    cham: 0.68,
    ten: {
      mui: "150S -1.3, 185L -1.3, 275F 1, 345O 2.2, 430L 2.2, 560O -1, 600L -1, 770S .3, 900S 0", duoi: "150S -.8, 190L -.8, 283F .7, 350O 1.5, 430L 1.5, 570O -.8, 610L -.8, 780S .2, 900S 0",
      lech: "150O -2, 435L -2, 590S .3, 760S 0", nghieng: "150S -5, 200L -5, 275F 3, 430L 5, 565O -6, 760S 1, 900S 0", cup: "190L 0, 275F 7, 345O -9, 435L -9, 540O 3, 690S 0",
    },
    vach: { dang: van(HOP.duoi), cong: "274L 0, 355O 1.3, 430L 1.3, 540S -1.6, 650S .8, 755S -.45, 860S 0" },
    root: { ty: "150S -1, 200L -1, 275F 0, 395O 5.4, 430L 5.4, 590S -2.5, 765S .7, 910S 0", r: "275L 0, 395O 5, 430L 5, 590S -4, 765S 1, 900S 0" },
  })),
};
