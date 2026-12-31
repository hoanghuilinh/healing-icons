import { spec } from "./_td.mjs";
import goc, { dam } from "../ky/compose.mjs";
const DUR = 920;
export default {
  y: "Bút rút hẳn lên khỏi miệng ô, đâm chéo một nhát lọt vào góc dưới trái như gạch chữ ký tắt, miệng ô khép theo sau lưng, cả ô bị đẩy trượt xa về góc ấy, rồi bút bật vọt ra ngoài và rơi về miệng ô",
  spec: spec(DUR, dam(DUR, { lui: 2.9, vao: 3.7, giat: 2.8, ra: 4.4, ro: 1.2, T: [160, 340, 460, 620, 780, 900] }), { tron: true }),
  ve: goc.ve,
};
