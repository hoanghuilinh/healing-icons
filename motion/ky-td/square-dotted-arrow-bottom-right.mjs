import { roi } from "../ky/square-caret-down.mjs";
import { biA } from "../ky/square-dotted-arrow-bottom-right.mjs";
export default {
  y: "Cú bi-a mạnh: mũi tên lùi ra ngoài góc rồi khép cánh thành cây cơ chọc suốt ô, hạt ở góc trên trái văng khỏi khung, cú va chạm chuyền từ hạt này sang hạt kế theo hai lối quanh viền, hạt nào trúng cũng nẩy bật ra ngoài, rồi lăn về",
  ...biA(1120, `190S -3.6, 220L -3.6, ${roi(220, -3.6, 372, 9.7)}, 420O 10.9, 460L 10.9, 800S -1, 960G 0`, "190S -3.3, 232L -3.3, 405S 3, 460L 3, 815S -.5, 970G 0", { cham: 372, buoc: 50, nay: 3.9, cuoi: 1.8, cai: 5.6, ve: 240 }),
};
