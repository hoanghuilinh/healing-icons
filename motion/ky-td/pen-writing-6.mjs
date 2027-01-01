import { spec } from "./_td.mjs";
import goc, { cuonNha } from "../ky/pen-writing-6.mjs";
const DUR = 1040;
export default {
  y: "Ngòi chộp đuôi sợi mực rồi cuốn nó ngược lên tới đỉnh, cả cây bút vung lật trọn tầm như cần câu, rồi quăng ngược xuống kéo theo một nét lượn suốt từ trên xuống đáy, theo đà hất lên không rồi đáp về thế viết",
  spec: spec(DUR, cuonNha(DUR, {
    len: [85, 285], nha: [315, 620], con: 1.5,
    x: "85S -3.9382, 620L -3.9382, 705O -.6, 860G .2, 980G 0", y: "85S -.7937, 620L -.7937, 715O -3.4, 870G .25, 980G 0", r: "85S 15, 165S 64, 285S 104, 315L 104, 445S 66, 620S 14, 725O -9, 870G 3, 980G 0",
    thut: "85L 0, 180S 1, 290S 0, 320L 0, 430S 1, 610S 0",
  }), { tron: true }),
  ve: goc.ve,
};
