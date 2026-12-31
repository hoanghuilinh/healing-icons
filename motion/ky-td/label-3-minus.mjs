import { spec } from "./_td.mjs";
import goc, { keoNhan } from "../ky/label-3-minus.mjs";
const DUR = 940, { bp } = keoNhan(DUR,
  { tx: "130O 1.4, 185L 1.4, 370O -4.7, 465L -4.7, 640G 2.2, 780G -.6, 890G 0", r: "130O 3, 185L 3, 360O -10, 465L -10, 640G 7, 780G -2, 890G 0" },
  [[0, "L", 1, 7.6667], [140, "O", 1.8, 12.4], [185, "L", 1.8, 12.4], [360, "O", -2.45, 0.35], [465, "L", -2.45, 0.35], [640, "G", 1.8, 9.4], [780, "G", 0.8, 7.3], [890, "G", 1, 7.6667]]);
export default {
  y: "Dấu trừ vươn thật dài ra bám lấy mép dưới tấm nhãn, rồi giật phắt sang trái lôi cả tấm nhãn tuột lùi hẳn theo đuôi, nhãn hãm lại ngóc mũi, rồi được thả cho phóng tới theo mũi nhọn, chúi mũi quá chỗ một chút và lùi về yên",
  spec: spec(DUR, bp, { tron: true }),
  ve: goc.ve,
};
