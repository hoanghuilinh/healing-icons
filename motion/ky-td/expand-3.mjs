import goc, { loXo } from "../ky/expand-3.mjs";
const phu = { ra: "170S 1.2, 215L 1.2, 310O 1.2, 360L 1.2, 485S -1.4, 530L -1.4, 690G .6, 870G 0" };
export default {
  y: "Hai mũi tên bị ấn dồn vào giữa như lò xo nén, chốt trên tuột trước: mũi trên trái bắn vọt ra khỏi khung kéo thân dài ngoẵng làm cả tấm giật xoay, tới mũi dưới phải bắn nốt hất tấm xoay ngược lại, hai đuôi đuổi theo, rồi cả tấm co nảy về",
  spec: loXo(980, [
    { ra: "170S -1.6, 215L -1.6, 330S 3.5, 365L 3.5, 460O 2.3, 540L 2.6, 700G -.7, 880G 0" }, phu,
    { ra: "170S -1.6, 215L -1.6, 330S -1.4, 360L -1.4, 480S 3, 540L 3, 700G -.7, 880G 0" }, phu,
  ], [{ ra: "170S -1.1, 385L -1.1, 510O 2.8, 545L 2.8, 700G -.5, 890G 0" }, { ra: "170S -1.1, 520L -1.1, 645O 1.2, 750G -.3, 910G 0" }], "170S 5, 210L 5, 330S -9, 360L -9, 490S 6, 530L 6, 690G -1.5, 860G 0"),
  ve: goc.ve,
};
