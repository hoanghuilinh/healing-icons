import { spec, net, mang, khoet } from "./_dung.mjs";
import { DUR, dauCong, bi, co, ranh } from "./stack-2-plus.mjs";
const O = "12 12", CONG = "M12 14.6667V9.3333M9.3333 12H14.6667";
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
      vachA: { o: O, [t]: bi(1.2667, -0.4267, 0.2667), ...co(doc, 10.5) },
      vachB: { o: O, [t]: bi(tre ? -1.0667 : -1.2667, 0.4267, -0.2667, tre), ...co(doc, 10.5, tre) },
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
    chinh: "M8.3333 19.6667H15.6667C17.1395 19.6667 18.3333 18.4728 18.3333 17V7C18.3333 5.5272 17.1395 4.3333 15.6667 4.3333H8.3333C6.8606 4.3333 5.6667 5.5272 5.6667 7V17C5.6667 18.4728 6.8606 19.6667 8.3333 19.6667Z",
    khoi: "M15.6667 3.3333H8.3333C6.3107 3.3333 4.6667 4.9773 4.6667 7V17C4.6667 19.0227 6.3107 20.6667 8.3333 20.6667H15.6667C17.6893 20.6667 19.3333 19.0227 19.3333 17V7C19.3333 4.9773 17.6893 3.3333 15.6667 3.3333Z",
    vachA: "M1.6667 5V19", vachB: "M22.3333 5V19",
  }),
};
