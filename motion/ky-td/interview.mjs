import goc, { phongVan } from "../ky/interview.mjs";
export default {
  y: "Phỏng vấn đổi lượt: người trái hất cằm nói trước, rồi bong bóng tung lên, đuôi quét sang chỉ vào người phải, người phải chồm hẳn tới ngửa mặt trả lời, người trái ngả lùi ra cúi nghe, rồi lượt nói quay về",
  spec: phongVan({
    dau1: { o: "3 9", r: "180O -11, 255L -11, 450G 12, 620L 12, 800G -2, 920G 0", tx: "180O 1, 255L 1, 450G -1.2, 620L -1.2, 800G .2, 920G 0", ty: "180O 0, 255L 0, 450G 1, 620L 1, 800G 0" },
    dau2: { o: "21 9", r: "180O -8, 255L -8, 445G 17, 600L 17, 790G -2, 920G 0", tx: "180O .8, 255L .8, 445G -1.7, 600L -1.7, 790G .2, 920G 0", ty: "180O .7, 255L .7, 445G .1, 600L .1, 790G 0" },
    bong: { o: "12 4.6667", r: "180O 8, 255L 8, 440G -13, 600L -13, 790G 3, 920G 0", tx: "180O .8, 255L .8, 440G -1.3, 600L -1.3, 790G 0", ty: "180O -1.3, 255L -1.3, 420G -3.6, 600L -3.2, 790G .2, 920G 0", s: "180O 1.02, 270G .95, 440O 1.14, 600G 1.1, 790G 1" },
  }),
  ve: goc.ve,
};
