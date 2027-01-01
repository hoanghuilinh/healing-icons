import { spec } from "./_td.mjs";
import goc, { quetKhung, docChu } from "../ky/square-dashed-text.mjs";
export default {
  y: "Bốn góc khung mở rộng lấy đà rồi khép sập thành một ô kín như máy quét, hai dòng chữ được đọc ra lần lượt, khung bật tung ra ngoài rồi lắng về chỗ",
  spec: spec(960, {
    ...quetKhung([[135, "O", -1.2], [320, "S", 2.1], [460, "L", 2.1], [605, "O", -4.4], [640, "L", -4.4], [800, "G", 0.5], [930, "G", 0]]),
    ...docChu([[100, "L", 0, 0, 8], [300, "S", 1, 0.3, 2.2], [315, "L", 1, 0.3, 2.2], [435, "O", 0.9, 0.2, 6.4], [475, "L", 0.9, 0.2, 6.4], [630, "G", -0.9, -1, 8], [800, "G", 0.15, 0.1, 8], [930, "G", 0, 0, 8]], [[80, "L", 0, 0, 4.3333], [280, "S", 1, -0.3, 1.3], [380, "L", 1, -0.3, 1.3], [490, "O", 0.8, -0.2, 4], [635, "G", -0.9, 1, 4.3333], [805, "G", 0.15, -0.1, 4.3333], [935, "G", 0, 0, 4.3333]]),
  }, { tron: true }),
  ve: goc.ve,
};
