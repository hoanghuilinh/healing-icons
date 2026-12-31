import { spec } from "./_td.mjs";
import goc from "../ky/user-short-hair-badge.mjs";
export default {
  y: "Ngả vai lấy đà rồi đổ cả người sang trái đưa ngực quẹt thẻ: thẻ tên lướt vụt ngang ngực kéo thành vệt, dừng thì loé to một cái như máy vừa nhận, cả người nảy bổng lên, rơi xuống đứng thẳng, thẻ trượt về chỗ",
  spec: spec(980, (() => {
    const di = (t, x) => `165G .4, ${t}L .4, ${t + 160}O ${x}, 505L ${x}, ${t + 460}G .4, 850G 0`, ha = { ty: "165G .3, 205L .3, 360G 1, 520L 1, 760G 0" }, loe = { s: "370L 1, 430P 1.2, 495L 1.2, 600G 1" };
    return {
      root: { o: "12 22.3333", tx: "165G .9, 205L .9, 375O -2, 505L -2, 690G .5, 860G 0", ty: "370L 0, 435O -2.2, 505L -2.1, 610F 0" },
      dau: { o: "12 14.6667", tx: "165G -.7, 205L -.7, 375O .7, 505L .7, 690G -.3, 860G 0", r: "165G -6, 205L -6, 375O 15, 505L 15, 690G -3, 860G 0", ty: "370L 0, 435O -2, 505L -2, 700G .2, 860G 0" },
      toc: { o: "12 8.6667", up: "dau", r: "205L 0, 320G -15, 440G 6, 550G 0" },
      vai: { o: "12 22.3333", r: "165G 3, 205L 3, 375O -9, 505L -9, 690G 1, 860G 0" }, vait: { o: "12 22.3333", k: "165G -4, 205L -4, 375O 13, 505L 13, 690G -2, 860G 0" },
      dan: { o: "14.5 21.6667", up: "vai", ...ha, tx: di(200, -4.8), ...loe, op: "0L 0, 9L 0, 10L 1, 920L 1, 921L 0" }, the: { o: "14.5 21.6667", up: "vai", ...ha, tx: di(228, -4.8), ...loe },
      dant: { o: "14.4 19.6667", up: "vait", tx: di(200, -4.7), ...loe, op: "0L 0, 9L 0, 10L 1, 920L 1, 921L 0" }, thet: { o: "14.4 19.6667", up: "vait", tx: di(228, -4.7), ...loe },
    };
  })(), { tron: true }),
  ve: goc.ve,
};
