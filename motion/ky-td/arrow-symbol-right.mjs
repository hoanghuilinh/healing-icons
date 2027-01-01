import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
import { canhRieng } from "../ky/arrow-symbol-left.mjs";
const DUR = 1150;
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Hình ở bản trong khung đã nối thêm đoạn dọc dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Hai cánh khép thành mũi lao, mũi tên ngả ra sau ngếch mũi như trên vai người ném, phóng vút theo đường vồng qua khung, chúi mũi cắm xuống, đuôi rung bần bật, rồi từng cánh bật ra lần lượt và cả mũi tên trượt về chỗ",
  spec: spec(DUR, {
    ...noiD(canhRieng(tenManh(DUR, HINH, {
      x: "200S -3.4, 233.333L -3.4, 433.333F 5.4, 700L 5.4, 950S -.5, 1100S 0", y: "200S 1.4, 233.333L 1.4, 333.333S -2.4, 433.333F 1.2, 700S 1, 950S -.2, 1100S 0", duoi: "233.333L 0, 366.667S -2.6, 466.667S 1, 650S 0", nghieng: "200S -13, 233.333L -13, 433.333S 8, 700L 7, 950S -2, 1100S 0", uon: "433.333L 0, 500S 17, 566.667S -19, 633.333S 13, 700S -7, 766.667S 0",
    }, HINH.dai / 2), "150S 24, 583.333L 24, 683.333S -16, 816.667S 3, 950S 0", "150S 24, 683.333L 24, 783.333S -16, 916.667S 3, 1050S 0")),
  }, { tron: true }),
  ve: goc.ve,
};
