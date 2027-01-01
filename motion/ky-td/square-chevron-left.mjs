import { roi } from "../ky/square-caret-down.mjs";
import { hopChevron } from "../ky/square-chevron-down.mjs";
import { H, rung } from "../ky/square-chevron-left.mjs";
export default {
  y: "Búng tay thật mạnh: cánh trên cuộn gập vào như ngón trỏ bị ngón cái giữ, ghì một nhịp, tuột ra thì quất bật mở, mũi gõ vách trái bắn hộp văng khỏi khung, hộp rung bần bật rộng rồi tắt dần, ngón tay khép về",
  ...hopChevron(980, H, {
    h: { tx: rung(338, -4.4, 5, 84), r: rung(338, -3, 5, 84) }, trai: "338L 0, 395O 1.4, 440L 1.4, 560S -.35, 680S 0",
  }, {
    c: { tx: `170S 1.3, 226L 1.3, ${roi(226, 1.3, 340, -2.9)}, 400O -4.4, 470L -4.4, 740S .5, 900G 0` },
    mb: "165S -22, 226L -24, 334S 23, 430L 25, 630S -6, 800S 0", ma: "165S -3, 226L -3, 360S 11, 450L 11, 660S -4, 820S 0",
    cb: "155S -9, 226L -10, 288S -19, 362S 13, 480S -4, 620S 0",
  }, 0.25),
};
