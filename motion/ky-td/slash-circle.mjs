import goc, { phong } from "../ky/slash-circle.mjs";
export default {
  y: "Vạch chéo co ngắn lùi về góc dưới trái lấy đà, vươn dài đẩy vòng tròn phồng theo hướng chéo, vạch rút phắt thì cả vòng bắn vọt chéo lên góc phải như đá rời ná, rơi về lún nhẹ rồi nằm yên",
  spec: phong(940, {
    nua: "140S -1.9, 170L -1.9, 330G 4.8, 350L 4.8, 490G -1, 660G 0", vong: "140S -.6, 170L -.6, 300G 0, 350L 0, 480O -.6, 560G 0, 690F 0, 745O -1.4, 840G .4, 915G 0",
    di: "140S -1, 170L -1, 330G 0, 530O 3.3, 560L 3.3, 690F 0, 745O -.7, 860G 0",
  }),
  ve: goc.ve,
};
