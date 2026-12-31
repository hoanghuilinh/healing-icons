import { spec } from "./_td.mjs";
import goc, { dayRut } from "../ky/id-badge-2.mjs";
const DUR = 920;
export default {
  y: "Thẻ bị giật thẳng xuống thật xa khỏi kẹp, dây rút căng dài ra giữ một nhịp rồi rút phắt thẻ bật lên hích cả kẹp nảy theo, người và hai dòng chữ trong thẻ nảy trễ",
  spec: spec(DUR, {
    ...dayRut(DUR, "100O -1, 285S 6.2, 370L 6.2, 545S -3, 590O -3.2, 730G .8, 870G 0", "150L 0, 285O .8, 375L .8, 545S -1.6, 590O -1.8, 740G .3, 870G 0"),
    dau: { o: "8.3587 10.692", up: "the", ty: "120L 0, 215O -.6, 370G .6, 420L .6, 530F 1.4, 620O -.6, 770G .3, 890G 0" },
    vai: { o: "8.3587 16.6667", up: "the", ty: "120L 0, 215O -.6, 370G .5, 420L .5, 530F 1.2, 640O -.7, 780G .2, 895G 0" },
    d1: { o: "15.8333 11", up: "the", ty: "120L 0, 230O -1.4, 380G .5, 425L .5, 540F 1.3, 655O -1.4, 795G .4, 900G 0" },
    d2: { o: "15.8333 15", up: "the", ty: "120L 0, 245O -1.4, 390G .5, 430L .5, 550F 1.3, 680O -1.4, 810G .4, 905G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
