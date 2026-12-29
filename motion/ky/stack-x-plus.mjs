import { spec, net, mang, khoet } from "./_dung.mjs";
import { DUR, dauCong, bi, co, ranh } from "./stack-2-plus.mjs";
const O = "9 9", CONG = "M9 11V7M7 9H11";
/**
 * Chồng ba thẻ: hai vạch ở hai phía thẻ chính. t: "tx" (trái phải) hoặc "ty" (trên dưới); tre: phía sau trễ hơn bao nhiêu ms.
 * Vạch chỉ cách mép khung .5 nên cả chồng ép vào giữa trước để lấy chỗ: thẻ chính hẹp lại .5 mỗi bên, hai vạch nép theo, rồi vạch dạt ra.
 * h: { chinh, khoi, vachA, vachB }, A là phía trái hoặc trên; vẽ vạch theo chiều tăng để "co" giữ nó ở giữa.
 */
export const baThe = (t, h, tre = 0) => {
  const doc = t === "tx" ? "ty" : "tx";
  const vach = (c) => net("vachA", h.vachA, c) + net("vachB", h.vachB, c);
  return {
    spec: spec(DUR, {
      chinh: { o: O, [t === "tx" ? "sx" : "sy"]: bi(0.91, 0.975, 1.012).replace("780G 0", "780G 1") },
      vachA: { o: O, [t]: bi(0.95, -0.32, 0.2), ...co(doc, 10.5) },
      vachB: { o: O, [t]: bi(tre ? -0.8 : -0.95, 0.32, -0.2, tre), ...co(doc, 10.5, tre) },
      // Lòng thẻ chính hẹp: dấu to nhất lúc chéo góc, về góc thẳng thì đúng cỡ để không chạm viền.
      cong: dauCong(O, { s: "150O .8, 205L .8, 320S 1.08, 400G 1, 620G .98, 760G 1" }),
    }),
    ve: {
      outline: net("chinh", h.chinh) + vach(2) + net("cong", CONG, 2),
      "outline-duo": mang("chinh", h.chinh, 2, 'opacity=".3"') + net("chinh", h.chinh) + vach(1) + net("cong", CONG),
      fill: vach(2) + khoet(ranh(CONG), mang("chinh", h.khoi)),
      "fill-duo": mang("chinh", h.khoi, 2, 'opacity=".4"') + vach(1) + net("cong", CONG),
    },
  };
};
export default {
  y: "Dấu cộng thu lại vặn ngược, hai thẻ hai bên nép vào thẻ chính, rồi dấu xoay bật một phần tư vòng làm hai thẻ cùng dạt ra hai phía và khớp về chỗ",
  ...baThe("tx", {
    chinh: "M6.25 14.75H11.75C12.8546 14.75 13.75 13.8546 13.75 12.75V5.25C13.75 4.14543 12.8546 3.25 11.75 3.25H6.25C5.14543 3.25 4.25 4.14543 4.25 5.25V12.75C4.25 13.8546 5.14543 14.75 6.25 14.75Z",
    khoi: "M11.75 2.5H6.25C4.733 2.5 3.5 3.733 3.5 5.25V12.75C3.5 14.267 4.733 15.5 6.25 15.5H11.75C13.267 15.5 14.5 14.267 14.5 12.75V5.25C14.5 3.733 13.267 2.5 11.75 2.5Z",
    vachA: "M1.25 3.75V14.25", vachB: "M16.75 3.75V14.25",
  }),
};
