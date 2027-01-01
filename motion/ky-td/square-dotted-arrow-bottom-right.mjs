import { roi } from "../ky/square-caret-down.mjs";
import { biA } from "../ky/square-dotted-arrow-bottom-right.mjs";
export default {
  y: "Cú bi-a mạnh: mũi tên lùi ra ngoài góc rồi khép cánh thành cây cơ chọc suốt ô, hạt ở góc trên trái văng khỏi khung, cú va chạm chuyền từ hạt này sang hạt kế theo hai lối quanh viền, hạt nào trúng cũng nẩy bật ra ngoài, rồi lăn về",
  ...biA(1120, `190S -2.6, 220L -2.6, ${roi(220, -2.6, 372, 9.7)}, 420O 10.9, 460L 10.9, 800S -1, 960G 0`, "190S -2.4, 232L -2.4, 405S 3, 460L 3, 815S -.5, 970G 0", { cham: 372, buoc: 50, nay: 2.8, nac: 0.9, cuoi: 1.8, cai: 4.5, ve: 240 }),
};
