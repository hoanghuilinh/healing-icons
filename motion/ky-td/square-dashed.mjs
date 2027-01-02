import { kienBo, VE } from "../ky/square-dashed.mjs";
import { k60 } from "../ky/repeat-2.mjs";
// Ô chạy sang phải bao nhiêu thì đàn kiến bò theo chiều kim đồng hồ bấy nhiêu: đáy bám đất như xích xe.
const k = (o) => Object.fromEntries(Object.entries(o).map(([n, m]) => [n, k60(m)]));
export default {
  y: "Đàn kiến khiêng cả cái ô như xích xe tăng: kiến bò quanh làm ô ngóc đầu lùi lấy đà rồi lao vọt sang phải ra khỏi khung, phanh gấp chúi mũi, kiến trượt thêm một đoạn, rồi cả đàn bò ngược kéo ô lùi về bến",
  spec: kienBo(1050, "8S -1.5, 10L -1.5, 27S 7.6, 31S 6.6, 33L 6.6, 50S -.5, 59S 0", (i) => [0, 0.5, 1, 1.5, 2, 1.7, 1.2, 0.6][i], {
    root: { o: "12 21.3333", ...k({ tx: "2L 0, 10S -1.5, 12L -1.5, 27S 4.3, 30S 3.9, 35L 3.9, 52S -.5, 61S 0", r: "2L 0, 10S -7, 14S -7, 22S -3, 29S 8, 32S 8, 40S -3, 52S 2, 61S 0" }) },
  }),
  ve: VE,
};
