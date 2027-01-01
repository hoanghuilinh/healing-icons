import { NGANG, tyLe } from "./aspect-ratio-horizontal.mjs";
export const K = tyLe(NGANG, 2, false);
export default {
  y: "Khung bị lệch nghiêng, hai góc ngắm tuột trượt ngược chiều nhau dọc hai cạnh vào gần giữa, rồi phóng ngược ra hai đầu, đập cạch vào đúng góc làm khung bật ngay ngắn lại",
  spec: K.spec(880, {
    ca: { r: "60L 0, 250S -12, 395L -12, 520S 4.5, 680G -1.2, 820G 0" },
    ga: { tx: "220S -4, 260L -4, 420S 1.1, 480L 1.1, 650G -.25, 800G 0" }, gb: { tx: "220S 4, 260L 4, 420S -1.1, 480L -1.1, 650G .25, 800G 0" },
  }),
  ve: K.ve,
};
