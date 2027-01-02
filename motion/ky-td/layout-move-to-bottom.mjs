import { mocTuong, HOP, gon, van } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Nhảy cầu: mũi tên bật lên lách ra phía đầu ván, giậm xuống làm đầu phải ván chúi, cả hộp rơi trũng và chúi góc phải theo, rồi ván quật ngược hất mũi tên, cả hộp bay bổng lên ngả người về sau, rơi về nhún một cái",
  ...gon(mocTuong(960, HOP.duoi, {
    ten: {
      mui: "150S -2, 185L -2, 275F 1, 335O 2.4, 400L 2.4, 520O -2.1, 610L -2.1, 790S .5, 910S 0", duoi: "150S -1, 190L -1, 283F .7, 340O 1.6, 400L 1.6, 530O -1.15, 610L -1.15, 790S .3, 910S 0",
      lech: "150O -2, 405L -2, 570S .6, 770S 0", nghieng: "150S -5, 200L -5, 275F 3, 400L 5, 530O -10, 770S 2, 910S 0", cup: "190L 0, 275F 7, 345O -9, 405L -9, 490O 3, 680S 0",
    },
    vach: { dang: van(HOP.duoi), cong: "274L 0, 340O 1.45, 400L 1.45, 490O -3.3, 610S 1.3, 720S -1, 830S .4, 920S 0" },
    root: { ty: "150S -1.2, 200L -1.2, 275F 0, 355O 4, 405L 4, 540O -5.2, 570L -5.2, 745F 1, 910S 0", r: "275L 0, 355O 5, 405L 5, 545O -8, 580L -8, 745S 1.5, 900S 0" },
  })),
};
