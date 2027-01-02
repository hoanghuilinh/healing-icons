import { sayRuou } from "../ky/rect-center-x.mjs";
export default {
  y: "Say rượu trong hành lang: ô loạng choạng nhào sang trái, vai đè vách trái đổ nghiêng hẳn ra ngoài, vách bật trả hất ô hổng chân nhào sang phải đè vách phải, rồi bị đẩy dựng dậy, lắc lư một cái và đứng thẳng đúng giữa hai vách",
  ...sayRuou(1000, { o: { tx: "120S .7, 300S -2.3, 335L -2.3, 525S 2.3, 560L 2.3, 720S -.4, 870S 0", ty: "335L 0, 430O -1.4, 525F 0, 560L 0, 640O -.5, 720F 0", r: "120S 5, 300S -18, 335L -18, 525S 17, 560L 17, 720S -3.5, 870S 0" } }),
};
