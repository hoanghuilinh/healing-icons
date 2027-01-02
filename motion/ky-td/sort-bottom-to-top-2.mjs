import { leoVach, veLeo } from "../ky/sort-bottom-to-top-2.mjs";
const B = leoVach(1150, {
  s: "16S -14.3, 18L -14.3, 30S 0, 36L 0, 43S 1.2, 46L 1.2, 57S 0", gap: "15L 0, 16L -1, 30L -1, 43S .1, 46L .1, 57S 0",
  giua: "1L 0, 9S -5, 22L -5, 32S 1.4, 42S 0", gach: { o: "3 5", r: "42L 0, 49O -15, 50L -15, 58F 0", tx: "42L 0, 48O -1.2, 51L -1.2, 60S 0" },
}, 0.6, 0.2);
export default {
  y: "Dây leo bắn vọt: mũi tụt xuống chân vách, phóng thẳng đứng lên vượt hẳn nóc, khựng lại chao đảo trên cao, rồi cả ngọn dây đổ ập sang trái quật xuống hàng đầu làm mẩu gạch bập bênh",
  spec: B.spec, ve: veLeo(B.nac),
};
