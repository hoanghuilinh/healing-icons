import { spec } from "./_td.mjs";
import { TREN, DUOI, VACH, TO, bung, veBung } from "../ky/arrows-from-line-y.mjs";
import { veVach, veQuanh } from "../ky/arrows-from-line-x.mjs";
import { haiMuiTen } from "../ky/arrows-expand-x.mjs";
import { vachVong } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
export default {
  y: "Vạch nén hơi phồng bụng to rồi bụp, mũi trên bắn vọt ra ngoài khung, mũi dưới bật xuống thấp; mũi trên rơi về giẫm lên vạch, vạch võng xuống truyền cú dội sang đẩy mũi dưới tụt thêm một nhịp, rồi vạch nhún trả cả hai về chỗ",
  spec: spec(DUR, {
    ...bung(DUR, "0L -1, 66.67L -1, 166.67S .8, 183.33L .8, 283.33F 2.1, 316.67L 2.1, 433.33S -1", 2.1),
    ...haiMuiTen(DUR, TREN, DUOI, {
      mui: "150S -2.5, 166.67L -2.5, 266.67F 3.4, 333.33O 4.7, 416.67L 4.7, 600F -1, 666.67O -2.4, 850S .7, 1050S 0", duoi: "150S -.1, 183.33L -.1, 283.33F 1.25, 350S 1.9, 433.33L 1.9, 600F -.9, 666.67O -2.6, 833.33S .5, 1050S 0", cup: "150S -6, 166.67L -6, 266.67F 13, 350O -10, 450S 0, 600F 6, 666.67O -9, 850S 2, 1050S 0",
    }, {
      mui: "150S -1.9, 183.33L -1.9, 283.33F 1.6, 350O 2.6, 400L 2.6, 600S .2, 616.67L .2, 700O 3.2, 900S -.5, 1083.33S 0", duoi: "150S -.1, 183.33L -.1, 283.33F 1.2, 350S 1.8, 400L 1.8, 600S 0, 666.67O 1.4, 733.33S 1.5, 900S -.4, 1083.33S 0", cup: "150S -5, 200L -5, 300F 9, 383.33O -7, 500S 0, 616.67L 0, 700O -8, 900S 2, 1083.33S 0",
    }),
    ...vachVong(DUR, VACH, { vong: "600L 0, 666.67O -1.5, 833.33S .4, 916.67S -.25, 1000S 0", di: "600L 0, 666.67O -.4, 833.33S 0" }),
  }, { tron: true }),
  ve: veQuanh(TREN, DUOI, (c) => veBung(c, 2.1) + veVach(VACH, c), TO),
};
