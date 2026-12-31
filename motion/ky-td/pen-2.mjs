import { spec } from "./_td.mjs";
import { lon } from "../ky/message-clip.mjs";
import goc, { doc2, GIUA } from "../ky/pen-2.mjs";
const DUR = 1100;
export default {
  y: "Bút được tung lên lật nửa vòng cho đầu tẩy chúc xuống, nện hai cái cộc cộc làm khớp kim loại xô dồn từng nhịp, rồi tung lên lật nốt nửa vòng cho ngòi cắm xuống đúng chỗ cũ",
  spec: spec(DUR, {
    but: { o: GIUA, deu: 360, r: `105S -10, ${lon(105, -10, 322, 185)}, 355O 180, 475L 180, ${lon(475, 180, 690, 365)}, 795G 358, 905G 360`, ...doc2("110S .5, 215O 3, 325F -1.5, 350L -1.5, 410G .7, 465F -1.4, 490L -1.4, 590O 3.1, 700F -1.4, 725L -1.4, 850G .3, 980G 0") },
    khop: { o: GIUA, up: "but", ...doc2("310L 0, 345F 1.15, 365L 1.15, 420G -.2, 455L 0, 485F 1.15, 505L 1.15, 600O -.2, 695L 0, 735O -.9, 880G 0") },
  }, { tron: true }),
  ve: goc.ve,
};
