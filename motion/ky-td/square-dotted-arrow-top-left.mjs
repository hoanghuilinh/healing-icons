import { bua } from "../ky/square-dotted-arrow-top-left.mjs";
import { roi } from "../ky/square-caret-down.mjs";
export default {
  y: "Búa nện mặt bàn: mũi tên cầm chắc đuôi giơ đầu búa lên cao, bổ xuống sát hàng hạt dưới đáy, mấy hạt ngay dưới búa bị dộng lún, các hạt còn lại bắn tung khỏi chỗ, mỗi hạt vọt một độ cao, hạt ở góc xa vọt cao nhất và đáp sau cùng rồi nẩy một cái nhỏ",
  ...bua(1000, {
    goc: `165S -14, 192L -14, ${roi(192, -14, 306, 17)}, 352L 17, 545S -5, 710S 1.3, 850S 0`, vuon: `165S -.4, 192L -.4, ${roi(192, -0.4, 306, 4.6)}, 352L 4.6, 535S -.6, 700S 0`, cup: `192L 0, 306S 18, 352L 18, 530S 0`,
    cham: 306, cao: [1.7, 2, 1.7, 1.8, 3, 4.3, 3.7, 4.8, 4.3, 5.9, 4.6], lun: { 2: 0.9, 3: 1.1 }, tre: [100, 80, 95, 85, 8, 14, 24, 20, 32, 30, 32], nac: 1,
  }),
};
