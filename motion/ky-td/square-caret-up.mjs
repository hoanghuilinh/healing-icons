import { hopCaret, roi } from "../ky/square-caret-down.mjs";
import { D } from "../ky/square-caret-up.mjs";
export default {
  y: "Phao nổi giữa sóng: tam giác bị dìm xuống kéo hộp chìm theo, tuột tay thì vọt lên húc trần, trần đội vồng, cả hộp bắn lên khỏi khung, rồi rơi xuống nghiêng ngả bập bềnh ngược nhịp với phao, nhỏ dần rồi lặng",
  ...hopCaret(1150, D, {
    h: { ty: "190S .6, 215L .6, 338S .2, 450S -4.7, 475L -4.7, 655S 1.7, 830S -.8, 990S .3, 1100G 0", r: "475L 0, 645S 7, 820S -5, 990S 1.5, 1110G 0" },
    tren: "338L 0, 420O 1.1, 465L 1.1, 595S -.35, 730S 0",
  }, {
    o: "12 13.5", ty: `190S 1.7, 215L 1.7, ${roi(215, 1.7, 340, -2.8)}, 420O -5.1, 465L -5.1, 645S 1.8, 820S -1, 980S .3, 1100G 0`,
    r: "190S -5, 340S 0, 465L 0, 615S -13, 790S 11, 950S -4, 1100G 0", sy: "190S .88, 215L .88, 300S 1.1, 340L 1.04, 420O .8, 465L .8, 595S 1.07, 750G 1",
  }, 0.16),
};
