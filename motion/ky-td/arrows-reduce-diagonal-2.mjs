import goc, { xoay } from "../ky/arrows-reduce-diagonal-2.mjs";
export default {
  y: "Hai tên vặn ngược và dạt ra xa rồi bị cuốn vào tâm như nước xuống cống, xoáy trọn một vòng, càng vào gần càng ngắn và nhanh, khối phía sau bị cuốn theo một phần tư vòng, rồi cả hai văng ra và lắng lại",
  spec: xoay(1040, "150S -24, 690S 369, 860G 357.5, 1000G 360",
    { mui: "150S -3.6, 180L -3.6, 390G 1.3, 510L 1.3, 690G -3.4, 870G .3, 1000G 0", duoi: "150S -3.2, 180L -3.2, 390G 3.7, 510L 3.7, 690G -3.2, 870G .3, 1000G 0" },
    { r: "150S -9, 220L -9, 740S 97, 900G 89, 1010G 90", sx: "150S 1.06, 430G .82, 520L .82, 710G 1.1, 880G .99, 1000G 1", sy: "150S 1.06, 430G .82, 520L .82, 710G 1.1, 880G .99, 1000G 1" }),
  ve: goc.ve,
};
