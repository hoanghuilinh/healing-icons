import { spec } from "./_td.mjs";
import goc, { luon } from "../ky/message-arrow-right.mjs";
const DUR = 960;
export default {
  y: "Mũi tên rúc sâu chúi đầu vào gầm góc bong bóng, rồi uốn mình luồn vọt hẳn ra ngoài như con rắn, ngóc cao đầu rồi quẫy trả, bong bóng đang bị tì liền bật ngửa ra sau quanh chóp đuôi rồi đung đưa về",
  spec: spec(DUR, luon(DUR, {
    ten: { tx: "200S -3.2, 250L -3.2, 440O 3.4, 530L 3.4, 720G -.4, 880G 0", ty: "200S 1.6, 250L 1.6, 340G 1.6, 470O -1.6, 540L -1.6, 710G .5, 870G 0", r: "200S 42, 250L 42, 440G -26, 510L -26, 690G 13, 860G 0" },
    than: { r: "60L 0, 210S 4, 270L 4, 450O -9.5, 520L -9.5, 700G 4, 880G 0" }, lanh: .7, hep: [4.6, 9],
  }), { tron: true }),
  ve: goc.ve,
};
