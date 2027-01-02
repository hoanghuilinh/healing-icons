import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/lock.mjs";
const DUR = 1000, RAD = Math.PI / 180;
// cao: thân nhấc khỏi đất; nga: góc ngả. Góc đáy bo bán kính 3,67 nên tính sẵn để góc thấp nhất chạm đúng mặt đất, thân ngả quanh bụng chứ không trượt.
const cao = doc("ty", "165L 0, 355S 3, 390L 3, 535F 0", DUR), nga = doc("r", "165L 0, 365O 15, 410L 15, 525G 8, 590F 0", DUR);
const thap = (r) => 5 * Math.sin(Math.abs(r)) + 3.6667 * (1 - Math.cos(r));
export default {
  y: "Lỗ khoá vặn một phần tư vòng, càng bật mở hất cả ổ khoá nhảy khỏi mặt đất ngả sang phải, rơi chạm bằng góc đáy rồi đổ phẳng xuống, càng sập lại đúng lúc thân nện đất",
  spec: spec(DUR, {
    root: {
      o: "12 22.6667", r: ghi(nga, DUR), ty: ghi((t) => -cao(t) - thap(nga(t) * RAD), DUR), tx: ghi((t) => -6.3333 * Math.sin(nga(t) * RAD), DUR),
      sy: "135S .85, 165L .85, 270O 1.02, 385G 1, 600L 1, 665O .86, 780G 1.03, 900G 1", sx: "135S 1.05, 165L 1.05, 270O .99, 385G 1, 600L 1, 665O 1.06, 780G .99, 900G 1",
    },
    shackle: { o: "16.3333 11", r: "145L 0, 315O 36, 430G 31, 614F 0" },
    keyhole: { o: "12 16.3333", r: "20L 0, 205S 90, 600L 90, 800S 0" },
  }),
  ve: goc.ve,
};
