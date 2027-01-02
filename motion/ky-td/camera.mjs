import { spec } from "./_td.mjs";
import goc from "../ky/camera.mjs";
export default {
  y: "Máy bị ấn xuống, màn trập khép lại và đèn tắt, rồi đèn loé bùng, sức giật hất cả máy nhấc bổng khỏi mặt đất ngửa nghiêng ra sau, ống kính bật mở, máy rơi xuống lún một nhịp rồi yên",
  spec: spec(900, {
    root: {
      o: "12 20.6667", ty: "185L 0, 410O -4.5, 450L -4.5, 595F 0", r: "185L 0, 425O -15.5, 460L -15.5, 595G 0, 695O 2, 805G 0",
      sy: "135S .9, 185L .9, 320O 1.02, 420G 1, 595L 1, 655O .89, 760G 1.02, 850G 1", sx: "135S 1.03, 185L 1.03, 320O .99, 420G 1, 595L 1, 655O 1.04, 760G .995, 850G 1",
    },
    kinh: { o: "12 12.6667", s: "40G 1, 160F .34, 200L .34, 430P 1" },
    den: { o: "5.6667 9", s: "40G 1, 145F .4, 160L .4, 240O 1.5, 350G 1.5, 560G 1" },
  }),
  ve: goc.ve,
};
