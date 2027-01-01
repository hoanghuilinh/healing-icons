import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-left-from-line.mjs";
import { tenManh, vachVong } from "../ky/arrow-down-to-line.mjs";
const DUR = 1000;
// Mũi tên lắc quanh chỗ xuyên qua vạch (cách mũi 16,67).
export default {
  y: "Mũi tên là cái chốt cài xuyên qua vạch: ấn lút sâu qua vạch, lay lên lay xuống cho lỏng làm vạch nghiêng theo, rồi giật phắt ra văng tới ngoài khung, vạch bật lại chao đảo rung ngang mấy nhịp mới yên",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "130S -1.4, 160L -1.4, 430G .5, 530O 5.6, 630L 5.6, 830S -1, 970S 0", duoi: "130S -7.6, 160L -7.6, 445G -5.8, 510O -.1, 590S 1.8, 665S .9, 750S 1, 860S -.8, 970S 0", nghieng: "160L 0, 240S 8, 330S -8, 420S 0", cup: "160L 0, 430G 10, 530O -9, 640L -6, 830S 2, 970S 0",
    }, 50 / 3),
    ...vachVong(DUR, HINH.vach, { di: "130S -.8, 160L -.8, 430G 1.8, 445L 1.8, 505O -2, 585S 2, 665S -1.3, 745S 1, 825S -.5, 900S .2, 970S 0", lac: "165L 0, 250S 6, 340S -6, 430S 0, 445L 0, 530S 4, 620S -3.4, 710S 2, 800S -1, 900S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
