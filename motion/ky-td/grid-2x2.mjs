import { toaDo, ve } from "../ky/grid-2x2.mjs";
import { k60 } from "../ky/repeat-2.mjs";
// Nửa thanh dài nhất 14,5 (đầu nét ra ngoài khung 3,5), lúc nghỉ 9. dai: độ dài theo khung 60 Hz.
const dai = [[0, 9, "L"], [34, 9, "L"], [39, 14.5, "O"], [41, 14.5, "L"], [48, 8, "S"], [54, 9.25, "S"], [58, 9, "S"]].map(([t, l, c]) => `${t}${c} ${+((1 - l / 14.5) / 1.01).toFixed(4)}`).join(", ");
const T = 33.4, H = 58.6, hien = k60(`${T}L 0, ${T + 0.06}L 1, ${H}L 1, ${H + 0.06}L 0`), an = k60(`0L 1, ${T}L 1, ${T + 0.06}L 0, ${H}L 0, ${H + 0.06}L 1`), nua = Object.fromEntries(["dt", "dd", "nt", "np"].map((n) => [n, { o: "12 12", d: k60(dai), op: hien }]));
export default {
  y: "Máy chấm toạ độ: giao điểm phóng lên góc trên phải, khựng chấm một cái, vụt chéo xuống góc dưới trái chấm cái nữa, rồi lao về giữa khoá đánh cạch làm hai thanh bắn dài ra ngoài cả bốn phía và rụt lại",
  spec: toaDo(1000, "5S -1.6, 12S 4.9, 14S 4.3, 15L 4.3, 24S -4.9, 26S -4.3, 27L -4.3, 33F 0", "5S 1.6, 12S -4.9, 14S -4.3, 15L -4.3, 24S 4.9, 26S 4.3, 27L 4.3, 33F 0", nua, an),
  ve: ve(true),
};
