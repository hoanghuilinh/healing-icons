import { mocTuong, HOP, gon } from "./layout-move-to-bottom.mjs";
// Vạch treo ở đầu trên như bao cát. Ngang dương là phía trên.
export default {
  y: "Đấm bao cát: mũi tên co tay ngửa nắm đấm lên, tống thẳng một cú dài vào vạch, vạch treo ở đầu trên văng chân ép vào vách, cả hộp giật lùi theo, rồi bao đu ngược trả đòn, mũi tên rụt về cúi né, bao lắc nhỏ dần",
  ...gon(mocTuong(920, HOP.trai, {
    ten: {
      mui: "160S -2.4, 195L -2.4, 280F 1.9, 325O 3.3, 370L 3.3, 500O -2.4, 580L -2.4, 760S .3, 880S 0", duoi: "160S -1.7, 200L -1.7, 290F .6, 335O 1.1, 370L 1.1, 500O -1.8, 580L -1.8, 760S .2, 880S 0",
      nghieng: "160S 13, 195L 13, 280F -3, 370L -3, 500O -15, 580L -15, 770S 2, 880S 0", cup: "195L 0, 270F 8, 325O -9, 375L -9, 490O 5, 650S 0",
    },
    vach: { o: "6.3333 7.6667", r: "282L 0, 335O 8.5, 372L 8.5, 525S -23, 665S 7, 785S -3, 880S 0" },
    root: { tx: "160S .35, 200L .35, 280L 0, 345O -.95, 380L -.95, 530S .8, 690S -.25, 820S 0" },
  })),
};
