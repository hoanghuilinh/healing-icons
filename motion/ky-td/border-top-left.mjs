import { na } from "../ky/border-top-left.mjs";
export default {
  y: "Ná cao su: hai đầu dây buộc ở hai góc, góc trên trái bị kéo nhọn hẳn ra ngoài khung, rồi buông, dây bật phắt chéo qua giữa gần thành đường thẳng, bắn lưới chấm văng khỏi góc dưới phải, chấm sát dây đi trước, rồi dây và chấm cùng co về, rung một nhịp và vuông góc lại",
  ...na(940, "140S -2.6, 168L -2.6, 300S 7.2, 345L 7.2, 530G -2, 670S .7, 820S 0", (h) => { const t = h * 8; return `${219 + t}L 0, ${309 + t}S 6, ${362 + t}L 6, ${590 + t}G -1.2, ${725 + t}S .35, ${850 + t}S 0`; }, 1.35),
};
