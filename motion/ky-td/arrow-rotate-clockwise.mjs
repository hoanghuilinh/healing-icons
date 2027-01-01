import goc, { nac } from "../ky/arrow-rotate-clockwise.mjs";
import { cungMui } from "../ky/arrow-rotate-anticlockwise.mjs";
// Khung hình: hai nấc 72 độ (khung 4 tới 18), kẹt ở nấc ba (18 tới 26), bung (27 tới 47).
export default {
  y: "Kim giây bị kẹt: nhích hai nấc ngon lành, nấc thứ ba gượng lên rồi tụt lại, cả vòng run và thu lại nén sức, rồi bật tung chạy vụt hết phần còn lại, vòng phồng ra, vọt quá đà khá xa rồi lùi về khớp chỗ",
  spec: cungMui(1100, 1, {
    mui: `66.667S -5, ${nac(2, 72, 4, 7, 4)}, 300L 144, 366.667S 168, 433.333S 138, 450L 138, 500F 158, 650L 311, 683.333L 343, 716.667L 367, 750L 383, 783.333L 387, 950S 357, 1030S 360`,
    s: "66.667S .97, 133L 1.03, 166L 1, 200L 1, 266L 1.03, 300L 1, 366.667S 1.03, 433.333S .9, 450L .9, 620S 1.13, 783.333L 1.13, 950G .98, 1040S 1", dai: "300L 0, 366S 12, 433S -34, 450L -34, 600S 28, 783S 14, 950S -6, 1040S 0", het: 1050,
  }),
  ve: goc.ve,
};
