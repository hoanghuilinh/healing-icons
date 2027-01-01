import { spec } from "./_td.mjs";
import goc from "../ky/user-history.mjs";
export default {
  y: "Người chạy đà leo cao sang trái, đạp vòng thời gian quay ngược vụt đi và nở to, mũi tên quét ra ngoài, người bị cuốn lên gần nằm ngang bên phải rồi trượt về quá đà mới đứng vững",
  spec: spec(1000, {
    root: { o: "12 12", s: "170O .92, 440G 1.16, 560L 1.16, 760G .97, 900G 1" },
    yen: { o: "12 12", r: "170O 17, 670S -374, 840G -360" },
    khe: { o: "12 12", r: "170O 17, 670S -374, 840G -360" },
    vai: { o: "12 12", r: "180O 30, 220L 30, 510G -66, 565L -66, 770G 13, 930G 0" },
    dau: { o: "12 21.6667", up: "vai", r: "170O 8, 235L 8, 380G -10, 540G 10, 600L 10, 800G -7, 950G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
