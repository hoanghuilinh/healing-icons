import { mocTuong, HOP, gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Đấm bao cát: mũi tên co tay ngửa nắm đấm, tống một cú dài vào vạch, chân vạch văng ép vào vách, cú đấm lôi cả hộp bay sang trái chúi đầu theo, rồi bao đu ngược trả đòn kéo hộp ngửa trở lại, mũi tên rụt về cúi né",
  ...gon(mocTuong(980, HOP.trai, {
    ten: {
      mui: "165S -2.4, 200L -2.4, 285F 1.9, 330O 3.3, 395L 3.3, 535O -2.4, 625L -2.4, 815S .3, 940S 0", duoi: "165S -1.7, 205L -1.7, 295F .6, 340O 1.1, 395L 1.1, 535O -1.8, 625L -1.8, 815S .2, 940S 0",
      nghieng: "165S 15, 200L 15, 285F -3, 395L -3, 535O -16, 625L -16, 825S 2, 940S 0", cup: "200L 0, 275F 8, 330O -9, 400L -9, 525O 5, 690S 0",
    },
    vach: { o: "6.3333 7.6667", r: "287L 0, 340O 8.5, 397L 8.5, 560S -25, 710S 8, 840S -3, 940S 0" },
    root: { tx: "165S 1.2, 205L 1.2, 285F 0, 375O -4.2, 410L -4.2, 590S 2, 760S -.5, 900S 0", r: "285L 0, 385O -6, 410L -6, 590S 4, 760S -1, 900S 0" },
  })),
};
