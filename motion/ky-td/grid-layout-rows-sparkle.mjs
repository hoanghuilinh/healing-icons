import { spec } from "./_td.mjs";
import goc, { domLoe } from "../ky/grid-layout-rows-sparkle.mjs";
export default {
  y: "Đốm ở góc thu nhỏ xoay ngược rồi bùng to xoay một phần tư vòng văng ra ngoài góc, xô hàng dưới trượt hẳn sang trái, hàng trên bị hất tung lên và nghiêng đi trễ hơn, rồi hai hàng rơi về thẳng lối",
  spec: spec(960, {
    ...domLoe({ r: "160O -30, 190L -30, 430S 97, 620G 87, 790G 90", s: "160O .6, 190L .6, 420O 1.6, 480L 1.6, 660G .92, 820G 1", tx: "190L 0, 430O .6, 480L .6, 660G -.1, 820G 0", ty: "190L 0, 430O 1, 480L 1, 660G -.1, 820G 0" }, "160O .5, 205L .5, 350O 1.9, 480L 1.9, 660G .92, 820G 1"),
    duoi: { o: "8 17.3333", tx: "225L 0, 425O -4, 485L -4, 690G .9, 860G 0", r: "225L 0, 425O 2, 485L 2, 690G 0" },
    tren: { o: "3.6667 9.6667", r: "280L 0, 475O -11, 520L -11, 700F 1.6, 870G 0", ty: "280L 0, 475O -2.4, 520L -2.4, 700F .5, 870G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
