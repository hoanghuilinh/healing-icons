import { motVong } from "../ky/grid-obj-snap-to-bottom-right.mjs";
export default {
  y: "Bi bật băng: ô co lại chạy ngược chiều kim đồng hồ, lao lên khung trên kéo cả khung vọt khỏi nóc, khung chun lại búng nó sang trái, khung kế lại bị lôi ra ngoài, búng xuống đáy, rồi búng nó trượt quá nhà và lùi về chỗ",
  ...motVong(["c", "b", "a", "d"], { dur: 1100, qua: 3.4, keo: true, lan: 3.6, cuoi: 1.5 }),
};
