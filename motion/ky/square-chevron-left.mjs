import { roi } from "./square-caret-down.mjs";
import { hopChevron } from "./square-chevron-down.mjs";
import { gocTron } from "./circle-chevron-down.mjs";
// Cánh a là ngón cái (dưới), cánh b là ngón trỏ (trên).
export const H = gocTron(180, { n: 3 });
/** Hộp bị búng trúng vách thì rung tắt dần: a là cú đầu, mỗi cú sau đổi chiều và còn 0,6. */
export const rung = (t0, a, n = 4, buoc = 72) => `${t0}L 0, ${Array.from({ length: n }, (_, i) => `${t0 + 62 + i * buoc}${i ? "S" : "O"} ${+(a * (-0.6) ** i).toFixed(2)}`).join(", ")}, ${t0 + 62 + n * buoc + 20}S 0`;
export default {
  y: "Búng tay: cánh trên cuộn gập vào như ngón trỏ bị ngón cái giữ, ghì một nhịp, tuột ra thì quất bật mở, phóng cả dấu sang trái, mũi gõ vách trái và cả hộp rung bần bật tắt dần, rồi ngón tay khép về",
  ...hopChevron(840, H, {
    h: { tx: rung(324, -1.25) }, trai: "324L 0, 380O 1, 420L 1, 520S -.2, 620S 0",
  }, {
    c: { tx: `165S 1.2, 214L 1.2, ${roi(214, 1.2, 326, -2.9)}, 380O -4, 440L -4, 660S .35, 790G 0` },
    mb: "160S -21, 214L -23, 318S 20, 400L 22, 560S -5, 710S 0", ma: "160S -3, 214L -3, 345S 8, 420L 8, 590S -3, 720S 0",
    cb: "150S -8, 214L -9, 275S -17, 345S 11, 450S -3, 560S 0",
  }),
};
