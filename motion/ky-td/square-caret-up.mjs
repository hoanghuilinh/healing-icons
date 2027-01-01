import { hopCaret } from "../ky/square-caret-down.mjs";
import { D } from "../ky/square-caret-up.mjs";
export default {
  y: "Phao nổi giữa sóng: tam giác bị dìm xuống kéo hộp chìm theo, tuột tay thì vọt lên húc trần, trần đội vồng, cả hộp bắn lên khỏi khung, rồi rơi xuống nghiêng ngả bập bềnh ngược nhịp với phao, nhỏ dần rồi lặng",
  ...hopCaret(1150, D, {
    h: { ty: "200S 1.1, 225L 1.1, 332S .3, 430O -4.4, 465L -4.4, 650S 1.7, 830S -.8, 990S .3, 1100G 0", r: "465L 0, 640S 7, 820S -5, 990S 1.5, 1110G 0" },
    tren: "328L 0, 410O 1.4, 455L 1.4, 590S -.4, 730S 0", duoi: "120L 0, 200S .8, 320S 0",
  }, {
    o: "12 13.5", ty: "200S 2.4, 225L 2.4, 334F -2.8, 415O -5.1, 455L -5.1, 640S 1.8, 820S -1, 980S .3, 1100G 0",
    r: "200S -5, 334S 0, 455L 0, 610S -13, 790S 11, 950S -4, 1100G 0", sy: "200S .88, 225L .88, 300S 1.12, 334L 1.04, 420O .8, 455L .8, 590S 1.07, 750G 1",
  }, 0.16),
};
