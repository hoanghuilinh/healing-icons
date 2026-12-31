import { spec } from "./_td.mjs";
import goc, { hatGiay } from "../ky/note-4.mjs";
const DUR = 1060;
export default {
  y: "Tờ giấy dán ở mép trên trĩu xuống, gió giật tung mép dưới lên hất cả tờ văng nghiêng, rồi rủ xuống đu sang bên kia và lặng dần, hai dòng chữ trôi theo trễ hơn",
  spec: spec(DUR, {
    than: { o: "12 3.6667", r: "145O 6, 390O -24, 460L -23.5, 720G 13, 890G -4, 1020G 0" },
    ...hatGiay(DUR, "145L 0, 390O -5.2, 430L -5.1, 575G 0", "145O -.5, 390O 1.2, 450L 1.1, 720G -1, 890G .4, 1010G 0", 145, 575),
  }, { tron: true }),
  ve: goc.ve,
};
