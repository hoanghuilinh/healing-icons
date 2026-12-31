import { spec } from "./_td.mjs";
import goc, { butVe } from "../ky/square-chart-pen.mjs";
const DUR = 1000;
export default {
  y: "Bút nhấc ra lấy đà rồi cắm sâu xuống ấn cột phải còn một mẩu, sau đó kéo ngòi vút lên cao khỏi ô, vẽ lại cột ấy thành cột cao nhất, hai cột kia thụp xuống nhường và cả ô bị lôi ngả theo bút, bút hạ về thì cột rơi về số cũ",
  spec: spec(DUR, butVe(DUR, { D: 340, B: 560 }, {
    nhip: [[[330, "L", 0], [530, "S", -2.8], [600, "L", -2.8], [750, "G", 0.6], [880, "G", 0]], [[310, "L", 0], [515, "S", -4.6], [640, "L", -4.6], [890, "G", 0]], (v) => [[605, "L", v], [725, "F", -0.8], [840, "O", 0.25], [930, "G", 0]]],
    nghieng: 1, nhipK: [[165, "L", 0], [290, "S", 4], [345, "L", 4], [560, "S", -6], [600, "L", -6], [750, "G", 1.2], [880, "G", -0.3], [960, "G", 0]],
  }, {
    tx: "120O 1.6, 290G 1.7, 340L 1.7, 560S .6, 620L .6, 790G .1, 900G 0", ty: "120O -2, 290G 4, 340L 4, 560S -3, 620L -3, 790G -.1, 900G 0", r: "120O 8, 290G -20, 340L -20, 560S 4, 620L 4, 790G -1, 900G 0",
  }), { tron: true }),
  ve: goc.ve,
};
