import { mocTuong, HOP, gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Đấm bao cát: mũi tên co tay ngửa nắm đấm, tống một cú dài vào vạch, chân vạch văng ép vào vách, cú đấm lôi cả hộp bay sang trái, rồi bao đu về kéo hộp ngửa nhẹ trở lại, mũi tên rụt tay cúi né",
  ...gon(mocTuong(960, HOP.trai, {
    ten: {
      mui: "165S -1.6, 200L -1.6, 285F 1.9, 330O 3.3, 415L 3.3, 550O -1.6, 590L -1.6, 770S .2, 890S 0", duoi: "165S -1.2, 205L -1.2, 295F .6, 340O 1.1, 415L 1.1, 550O -1.3, 590L -1.3, 770S .2, 890S 0",
      nghieng: "165S 9, 200L 9, 285F -2, 415L -2, 550O -9, 580L -9, 750S 1, 890S 0", cup: "200L 0, 275F 8, 330O -9, 415L -9, 540O 4, 690S 0",
    },
    vach: { o: "6.3333 7.6667", r: "287L 0, 340O 8.8, 418L 8.8, 570S -12, 705S 4.5, 825S -1.5, 915S 0" },
    root: { tx: "165S 1.2, 205L 1.2, 287F 0, 395O -4.8, 425L -4.8, 600S 1.4, 770S -.4, 900S 0", r: "350L 0, 430O -2, 590S 3, 760S -.8, 900S 0" },
  })),
};
