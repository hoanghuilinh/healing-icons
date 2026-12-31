import { spec } from "./_td.mjs";
import goc, { dongRa } from "../ky/user-list.mjs";
export default {
  y: "Người kiễng vọt lên quá dòng đầu, ba dòng bắn vụt ra khỏi mép lần lượt rồi giật về, người ngả theo từng dòng, thụp xuống tận đáy ở dòng cuối rồi bật thẳng lên",
  spec: spec(1000, {
    d1: dongRa("15.6667 4.3333", 185, .74, 4.5, 150), d2: dongRa("15.6667 9", 320, .74, 4.5, 150), d3: dongRa("18 13.6667", 455, .62, 4.5, 150),
    vai: { o: "9.0773 21.6667", sy: "170O 1.2, 310L 1.2, 405O 1.02, 450L 1.02, 575O .8, 640L .8, 820G 1.05, 950G 1", sx: "170O .92, 310L .92, 405O 1, 450L 1, 575O 1.1, 640L 1.1, 820G .99, 950G 1", ty: "170O -1.4, 310L -1.4, 405O 0, 450L 0, 575O 2.9, 640L 2.9, 820G -.4, 950G 0", r: "170O -7, 310L -7, 405O 0, 450L 0, 575O 7, 640L 7, 820G -1, 950G 0" },
    dau: { o: "9.076 6.6667", ty: "170O -5, 310L -5, 415O 0, 450L 0, 580O 5, 640L 5, 830G -1.1, 960G 0", tx: "170O -2.6, 310L -2.6, 415O 0, 450L 0, 580O 1, 640L 1, 760G -.4, 960G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
