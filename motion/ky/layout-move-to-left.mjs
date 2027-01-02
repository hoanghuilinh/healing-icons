import { mocTuong, HOP, gon } from "./layout-move-to-bottom.mjs";
// Vạch treo ở đầu trên như bao cát. Ngang dương là phía trên.
export default {
  y: "Đấm bao cát: mũi tên co tay ngửa nắm đấm lên, tống thẳng một cú dài vào vạch, vạch treo ở đầu trên văng chân ép vào vách, cả hộp giật lùi theo, rồi bao đu về, mũi tên rụt tay cúi né, bao lắc nhỏ dần",
  ...gon(mocTuong(900, HOP.trai, {
    ten: {
      mui: "160S -1.6, 195L -1.6, 280F 1.9, 325O 3.3, 385L 3.3, 510O -1.6, 550L -1.6, 720S .2, 840S 0", duoi: "160S -1.2, 200L -1.2, 290F .6, 335O 1.1, 385L 1.1, 510O -1.3, 550L -1.3, 720S .2, 840S 0",
      nghieng: "160S 8, 195L 8, 280F -2, 385L -2, 510O -8, 540L -8, 700S 1, 840S 0", cup: "195L 0, 270F 8, 325O -9, 390L -9, 500O 4, 650S 0",
    },
    vach: { o: "6.3333 7.6667", r: "282L 0, 335O 8.5, 388L 8.5, 530S -11, 660S 4, 770S -1.5, 860S 0" },
    root: { tx: "160S .35, 200L .35, 280L 0, 345O -.95, 390L -.95, 530S .5, 690S -.15, 820S 0" },
  })),
};
