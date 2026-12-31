import { spec } from "./_td.mjs";
import goc, { dai } from "../ky/chat-bubble-user-2.mjs";
export default {
  y: "Người ngả hẳn ra sau lấy hơi, bong bóng co ngắn về phía đuôi, rồi chồm tới nói hai tiếng, tiếng đầu bong bóng bật dài gần đủ, tiếng sau vọt quá cỡ và hất nghiêng quanh đuôi rồi hạ về",
  spec: spec(960, {
    ...dai("185S -4.6, 230L -4.6, 340O -1.4, 395L -1.4, 545O 2, 590L 2, 730G -.5, 870G 0", "185S 2.6, 230L 2.6, 340O 1, 395L 1, 545O -1.2, 590L -1.2, 730G .3, 870G 0",
      { r: "185S 11, 230L 11, 340O -3, 395G 3, 545O -10, 590L -10, 730G 2, 880G 0" }),
    dau: { o: "6.068 11.6667", tx: "180S -3.6, 215L -3.6, 325O .5, 380G -.9, 520O .5, 580L .5, 730G -.3, 880G 0", ty: "180S .1, 215L .1, 325O .4, 380G -.2, 520O .5, 580L .5, 730G -.1, 880G 0" },
    vai: { o: "6.068 22.3333", tx: "180S -.6, 215L -.6, 325O 0", r: "180S -10, 215L -10, 325O 5, 380G -2, 520O 10, 580L 10, 730G -2, 880G 0" },
    vaiT: { o: "6.068 22.3333", tx: "180S -.4, 215L -.4, 325O 0", k: "180S 18, 215L 18, 325O -9, 380G 2, 520O -17, 580L -17, 730G 4, 880G 0", sy: "180S 1.05, 215L 1.05, 325O .95, 380G .98, 520O .91, 580L .91, 730G 1.02, 880G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
