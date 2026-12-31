import { spec } from "./_td.mjs";
import goc from "../ky/user-long-hair-badge.mjs";
const the = { r: "160G -4, 190L -4, 370S 102, 450S 68, 520S 86, 700S -4, 790O 0", s: "605L 1, 705P 1.2, 780L 1.2, 930G 1" };
export default {
  y: "Một đầu ghim bật tuột, thẻ ngực rơi lủng lẳng quất qua lại trên ghim còn lại, người đổ nghiêng cúi gập xuống ngó, lọn tóc đổ theo, rồi thẻ được bấm tách về ngay ngắn, người bật thẳng ưỡn ngực, đầu ngẩng cao, tóc hất tung",
  spec: spec(1000, {
    root: { o: "12 22.3333", r: "160G -3, 200L -3, 390G 7, 565L 7, 715G -3, 800L -3, 940G 0", ty: "570L 0, 715G -1.7, 780L -1.7, 890F .2, 950G 0" },
    dau: { o: "12 14.6667", ty: "160G -1, 200L -1, 390G -1.7, 565L -1.7, 715G -3.8, 795L -3.8, 940G 0", tx: "200L 0, 390G 2, 565L 2, 715G -.3, 930G 0", r: "160G -5, 200L -5, 390G 19, 565L 19, 715G -5, 795L -5, 940G 0" },
    mai: { o: "12 8.6667", up: "dau", ty: "200L 0, 390G 1.5, 565L 1.5, 715G 0", tx: "160G -.7, 200L -.7, 390G 1.8, 565L 1.8, 715G -.7, 920G 0" },
    phai: { o: "19 12.3333", up: "dau", r: "230L 0, 440S 20, 580L 16, 755S -66, 785L -64, 905S 10, 970G 0", s: "580L 1, 750S 1.18, 890G 1" },
    vai: { o: "12 22.3333", sy: "160G 1.1, 200L 1.1, 390G 1.12, 565L 1.12, 715G 1.2, 795L 1.2, 940G 1", ty: "200L 0, 390G -.4, 565L -.4, 715G -1.4, 795L -1.4, 940G 0" },
    the: { o: "13 21.6667", ty: "160G -.4, 200L -.4, 360G -1.2, 530L -1.2, 630G -.5, 795L -.5, 940G 0", ...the },
    thet: { o: "13 19.6667", ty: "160G -.8, 200L -.8, 350G -2.65, 545L -2.65, 590S -2.9, 760S -1.4, 795L -1.4, 940G 0", ...the },
  }, { tron: true }),
  ve: goc.ve,
};
