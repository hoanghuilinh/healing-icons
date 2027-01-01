import { bangChuyen } from "../ky/square-chevron-right.mjs";
import { roi } from "../ky/square-caret-down.mjs";
export default {
  y: "Băng chuyền chạy mạnh: dấu góc ngả về sau lấy đà, khép cánh lao sang phải chui qua vách, dấu kế tiếp ló ra từ vách trái nối đuôi, hộp bị kéo bốc đầu chồm hẳn khỏi khung, dấu mới phanh lại xoè cánh, hộp rơi ngồi về",
  ...bangChuyen(1020, {
    h: { o: "4.6667 21.3333", tx: "291L 0, 465S 4.6, 505L 4.6, 740S -1, 900G 0", r: "291L 0, 440S 5, 475L 5, 660S -1.5, 830S 0" }, phai: "291L 0, 362S 1.1, 510S 0",
  }, { tx: `170S -2, 200L -2, ${roi(200, -2, 365, 16, 10)}`, m: "170S 11, 200L 11, 325S -24", c: "200L 0, 300S -6" },
  { tx: "0L -16, 295L -13, 378L -1.8, 475O 1.3, 505L 1.3, 710S -.5, 890G 0", m: "0L -10, 378L -10, 510S 19, 710S -5, 890S 0", c: "0L -6, 378L -6, 495S 11, 640S 0" }, 0.2),
};
