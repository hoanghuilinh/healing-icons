import { spec } from "./_td.mjs";
import goc, { HINH, nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 900;
export default {
  y: "Như chim đậu: vút lên cao khép chặt cánh, bổ nhào xuống quá mặt khung, hai cánh quạt bung hết cỡ hãm lại, ngọn oằn xuống, rồi thu cánh về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "200S -7.6, 390F 7.6, 480L 7.6, 680G -.7, 850G 0",
    m: "200S -13, 360S -20, 505O 21, 690G -6, 860G 0",
    c: "200S 10, 355S -14, 430S -20, 550S 9, 730G -4, 880G 0",
  }, DUR), { tron: true }),
  ve: goc.ve,
};
