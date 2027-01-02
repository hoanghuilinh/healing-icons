import { motVong } from "../ky/grid-obj-snap-to-bottom-right.mjs";
export default {
  y: "Bi bật băng: ô chạy ngược chiều kim đồng hồ, lao lên khung trên kéo cả khung vọt khỏi nóc, khung chun lại búng nó sang trái, khung kế lại bị lôi ra ngoài, búng xuống đáy, rồi búng nó trượt quá nhà và lùi về chỗ",
  ...motVong(["c", "b", "a", "d"], { qua: 4.8, keo: 3.4, cuoi: 1.5, lan: 4.8 }),
};
