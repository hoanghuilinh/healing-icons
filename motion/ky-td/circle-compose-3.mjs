import { spec } from "./_td.mjs";
import goc, { quet, uonTre } from "../ky/circle-compose-3.mjs";
const DUR = 1000;
export default {
  y: "Chiếc lông vũ vươn hết cỡ quét một vòng cung rộng qua đỉnh vòng sang hẳn bên trái, ngọn vượt ra ngoài và cong sâu vì trễ, miệng vòng mở ra trước ngọn lông và khép lại sau lưng nó, vòng bị kéo lệch theo, rồi lông phẩy ngược về, ngọn vẩy thêm một cái",
  spec: spec(DUR, quet(DUR, {
    goc: "130S 13, 440G -98, 475L -98, 755G 6, 925G 0",
    khe: 1.5, xa: (r) => 0.9 * Math.sin((Math.min(98, Math.max(0, -r)) / 98) * Math.PI),
    khop: uonTre([[100, "S", -1.6], [285, "G", 3.8], [480, "G", -3.8], [645, "G", -4.4], [815, "G", 2.4], [930, "G", 0]], 13, [0, 1.6, 1.8, 1.9]),
    vong: { o: "12 12", tx: "250L 0, 450O -1.7, 495L -1.7, 760G .8, 925G 0", ty: "250L 0, 450O .9, 495L .9, 760G -.3, 925G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
