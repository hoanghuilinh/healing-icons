import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-right-to-line.mjs";
import { tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 940;
export default {
  y: "Mũi tên lùi xa chồm đầu lên như con cừu đực, bổ xuống húc thẳng vào vạch, đầu mũi bẹp bè ra, vạch oằn cong ra ngoài khung, ghì một nhịp rồi vạch hất mũi tên văng ngược, đầu chúi loạng choạng rồi đứng lại",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "190S -1.75, 230L -1.75, 330F 1.1, 390O 6.9, 455G 7.4, 560S -1.7, 610L -1.7, 820G 0", duoi: "190S -4, 240L -4, 390F 5.2, 455G 5.8, 580S -2.6, 620L -2.6, 820G 0",
      bep: "315L 0, 385O 2.3, 455G 2.5, 530S -.3, 700G 0", xoe: "315L 0, 385O 1.4, 455G 1.6, 550O -.3, 700G 0", cup: "230L 0, 310G .9, 385O -1.1, 455G -1.2, 540O 1, 700G 0",
      nghieng: "190S -14, 230L -14, 320F 0, 470L 0, 590O 11, 720S -4, 830S 0",
    }),
    ...vachCong(DUR, HINH, { di: "333L 0, 392O 1.4, 455G 1.6, 578S -.6, 690G 0", vong: "333L 0, 392O 2.1, 455G 2.5, 578S -1.9, 660S .6, 730S -.4, 820S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
