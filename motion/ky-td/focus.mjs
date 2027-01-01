import goc, { veoNet } from "../ky/focus.mjs";
const DUR = 1020, r = (d) => ({ r: d > 0 ? "150S 9, 175L 9, 310F 0, 345L 0, 485S 11, 515L 11, 630F 0" : "150S -9, 330L -9, 470F 0, 505L 0, 620S 0" });
export default {
  y: "Ống kính dò nét: bốn góc khung văng rộng ra và ngả đi, hai góc chéo vụt về véo chấm nheo lại như đồng tử mèo, bị hất văng xa hơn nữa khi hai góc chéo kia véo ngược chiều, rồi cả bốn góc cùng chộp lại, chấm co tròn bắt được nét rồi nở bung",
  spec: veoNet(DUR, "150S 3.1, 175L 3.1, 310F -2.5, 345L -2.5, 485S 4.9, 515L 4.9, 630F -1.45, 690L -1.45, 850G 1, 985G 0", "150S 3.1, 330L 3.1, 470F -2.5, 505L -2.5, 630S -1.45, 690L -1.45, 850G 1, 985G 0", {
    sx: "272L 1, 335O .68, 355L .68, 475S 1.14, 605L 1.1, 675O .7, 710L .7, 840G 1.22, 980G 1", sy: "272L 1, 335O 1.14, 355L 1.14, 432L 1.08, 496O .68, 515L .68, 610S .95, 675O .7, 710L .7, 840G 1.22, 980G 1",
  }, [r(1), r(-1), r(1), r(-1)]),
  ve: goc.ve,
};
