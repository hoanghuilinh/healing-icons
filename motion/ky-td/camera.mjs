import { spec, ghi } from "./_td.mjs";
import goc from "../ky/camera.mjs";
const DUR = 900, LEN = 185, DINH = 365, DAT = 585;
// Một đường bay duy nhất cho cả độ cao và góc ngả: vọt nhanh, chậm dần tới đỉnh rồi rơi nhanh dần, không treo lại trên không.
const bay = (t) => (t <= LEN || t >= DAT ? 0 : t < DINH ? 1 - (1 - (t - LEN) / (DINH - LEN)) ** 2.6 : 1 - ((t - DINH) / (DAT - DINH)) ** 2);
const nga = (t) => (t < DAT ? -15.5 * bay(t) : t < DAT + 200 ? 1.8 * Math.sin((Math.PI * (t - DAT)) / 200) ** 2 : 0);
export default {
  y: "Máy bị ấn xuống, màn trập khép lại và đèn tắt, rồi đèn loé bùng, sức giật hất cả máy nhấc bổng khỏi mặt đất ngửa nghiêng ra sau, ống kính bật mở, máy rơi xuống lún một nhịp rồi yên",
  spec: spec(DUR, {
    root: {
      o: "12 20.6667", ty: ghi((t) => -4.5 * bay(t), DUR), r: ghi(nga, DUR),
      sy: "135S .9, 185L .9, 320O 1.02, 420G 1, 585L 1, 645O .89, 750G 1.02, 840G 1", sx: "135S 1.03, 185L 1.03, 320O .99, 420G 1, 585L 1, 645O 1.04, 750G .995, 840G 1",
    },
    kinh: { o: "12 12.6667", s: "40G 1, 160F .34, 200L .34, 430P 1" },
    den: { o: "5.6667 9", s: "40G 1, 145F .4, 160L .4, 240O 1.5, 350G 1.5, 560G 1" },
  }),
  ve: goc.ve,
};
