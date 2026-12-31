import { spec } from "./_td.mjs";
import goc, { chamVong } from "../ky/chat-info.mjs";
const DUR = 980;
export default {
  y: "Chữ i nhún sâu xuống hất chấm văng khỏi đầu, cả bong bóng bật khỏi mặt đất lăn ngược theo đà, chấm chạy trọn một vòng trong lòng, thân chữ nhảy cao cho chấm chui qua dưới chân, bong bóng rơi xuống đúng lúc chấm đáp về đầu chữ, lăn trả một lần rồi yên",
  spec: spec(DUR, {
    bong: { o: "12 12", r: "145S 3, 370O -19, 455G -17, 625S 6, 800G -1.5, 940G 0", ty: "145S .7, 365O -3.4, 430G -3.3, 585F .6, 660O 1, 820G -.2, 940G 0" },
    than: { o: "12 18", up: "bong", sy: "145O .8, 160L .8, 245O 1.08, 325G 1, 470L 1, 515O .92, 560G 1, 585L 1, 655O .8, 820G 1.04, 950G 1", ty: "145O .7, 160L .7, 245O 0, 350O -2.9, 405G -2.9, 480F 0, 585L 0, 655O .7, 820G -.1, 950G 0" },
    cham: chamVong(DUR, { T0: 145, T1: 585, nhun: 1.6, lun: 1.7, lui: 16, day: 6.15 }),
  }, { tron: true }),
  ve: goc.ve,
};
