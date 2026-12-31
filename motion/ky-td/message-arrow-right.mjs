import { spec } from "./_td.mjs";
import goc, { luon } from "../ky/message-arrow-right.mjs";
const DUR = 940;
export default {
  y: "Mũi tên rụt đầu thật sâu vào trong bong bóng như rùa rụt cổ, đẩy bong bóng ngả lùi, khựng một nhịp rồi phóng vọt hẳn ra ngoài, đuôi giãn dài tới sau, bong bóng bị giật chúi theo rồi bật ngửa về",
  spec: spec(DUR, luon(DUR, {
    ten: { tx: "30L 0, 250S -5.5, 325L -5.5, 425F 3.4, 510L 3.4, 660G -1, 810G 0", r: "425L 0, 495O -6, 660G 3, 810G 0" },
    cuoi: "30L 0, 250S -1.2, 375L -1.2, 490O 3.4, 530L 3.4, 685G -1, 830G 0",
    than: { r: "50L 0, 265S -5.5, 335L -5.5, 490O 7, 535L 7, 690G -3.5, 850G 0" }, lanh: .7, hep: [4.6, 9],
  }), { tron: true }),
  ve: goc.ve,
};
