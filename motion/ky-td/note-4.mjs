import { spec } from "./_td.mjs";
import goc, { hatGiay } from "../ky/note-4.mjs";
const DUR = 1060;
export default {
  y: "Tờ giấy dán ở mép trên trĩu xuống, gió giật tung mép dưới lên hất cả tờ văng nghiêng, rồi rủ xuống đu sang bên kia và lặng dần, hai dòng chữ trôi theo trễ hơn",
  spec: spec(DUR, {
    than: { o: "12 3.6667", r: "145O 6, 390O -24, 440L -23, 660G 13, 850G -4, 1010G 0" },
    ...hatGiay(DUR, "145O .45, 390O -5.5, 440L -5.3, 660G .45, 820G -.8, 980G 0", "145O -.5, 390O 1.4, 440L 1.3, 660G -1.1, 850G .4, 1000G 0"),
  }, { tron: true }),
  ve: goc.ve,
};
